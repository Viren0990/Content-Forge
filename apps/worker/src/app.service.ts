import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { pipeline } from 'node:stream/promises';
import ffmpeg from 'fluent-ffmpeg';
import { AiServiceService } from './ai-service/ai-service.service';
import { PrismaService } from '@repo/database';
import { JobStatus } from '@prisma/client';


@Injectable()
export class AppService implements OnModuleInit {
  private readonly logger = new Logger(AppService.name);
  private s3Client: S3Client;
  private bucketName: string;
  private readonly TIMEOUT_MS = 6 * 60 * 1000;

  

  constructor(private readonly configService: ConfigService, private readonly aiService: AiServiceService, private readonly prisma: PrismaService) {
    // 1. Initialize S3 (MinIO) Client
    this.s3Client = new S3Client({
      region: this.configService.get<string>('AWS_REGION'),
      endpoint: this.configService.get<string>('AWS_ENDPOINT'),
      forcePathStyle: true, // Needed for MinIO
      credentials: {
        accessKeyId: this.configService.get<string>('AWS_ACCESS_KEY_ID') || '',
        secretAccessKey: this.configService.get<string>('AWS_SECRET_ACCESS_KEY') || '',
      },
    });
    this.bucketName = this.configService.get<string>('AWS_BUCKET_NAME') || '';
  }

  async onModuleInit() {
    this.logger.log('🧹 Checking for zombie jobs...');
    
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);

    const result = await this.prisma.videoJob.updateMany({
      where: {
        status: { in: [JobStatus.PROCESSING, JobStatus.PENDING] },
        updatedAt: { lt: tenMinutesAgo }, // "Younger than" 10 mins ago
      },
      data: {
        status: JobStatus.FAILED,
      },
    });

    if (result.count > 0) {
      this.logger.warn(`🧟 Marked ${result.count} stuck jobs as FAILED.`);
    } else {
      this.logger.log('✨ No zombie jobs found.');
    }
  }

 async processVideo(data: { jobId: string; s3Key: string; userId: string }) {
    this.logger.log(`🎬 Start processing Job: ${data.jobId}`);

    // Mark as PROCESSING
    await this.prisma.videoJob.update({
        where: { id: data.jobId },
        data: { status: JobStatus.PROCESSING }
    });

    const inputPath = path.resolve(`./tmp/${data.jobId}.mp4`);
    const outputPath = path.resolve(`./tmp/${data.jobId}.wav`);
    if (!fs.existsSync('./tmp')) fs.mkdirSync('./tmp');

    try {
      // 🏎️ The Race: Actual Job vs. The Timer
      await Promise.race([
        this.performJobLogic(data, inputPath, outputPath),
        this.createTimeout(this.TIMEOUT_MS)
      ]);

    } catch (error) {
      this.logger.error(`❌ Job Failed: ${error.message}`);
      
      // Update DB to FAILED
      await this.prisma.videoJob.update({
        where: { id: data.jobId },
        data: { status: JobStatus.FAILED }
      });

      // Cleanup S3 on Failure
      await this.deleteFromS3(data.s3Key);
      
      return;
    } finally {
      // Cleanup Local Files
      this.cleanup(inputPath, outputPath);
    }
  }

  // --- The Actual Work (Refactored) ---
  private async performJobLogic(data: any, inputPath: string, outputPath: string) {
      // 1. Download
      this.logger.log('⬇️ Downloading from S3...');
      await this.downloadFromS3(data.s3Key, inputPath);
      
      // 2. Extract Audio
      this.logger.log('🎧 Extracting Audio...');
      await this.extractAudio(inputPath, outputPath);

      // 3. AI Processing
      const transcript = await this.aiService.transcribe(outputPath);
      const content = await this.aiService.generateContent(transcript);

      // 4. Save Success
      await this.prisma.videoJob.update({
        where: { id: data.jobId },
        data: {
            status: JobStatus.COMPLETED,
            transcript: transcript,
            linkedInPost: content.linkedIn,
            twitterThread: content.twitter,
            blogPost: content.blog,
        }
      });
      this.logger.log(`✅ Job ${data.jobId} Completed!`);

      // 5. Delete Video from S3 (Save Storage)
      await this.deleteFromS3(data.s3Key);
  }
  // --- HELPER FUNCTIONS ---
  private createTimeout(ms: number): Promise<void> {
    return new Promise((_, reject) => {
        setTimeout(() => reject(new Error(`Job timed out after ${ms/1000}s`)), ms);
    });
  }

  private async downloadFromS3(key: string, localPath: string) {
    const command = new GetObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });

    const response = await this.s3Client.send(command);
    
    // Create a write stream to save the file
    const fileStream = fs.createWriteStream(localPath);

    // Pipe the S3 stream into the file
    // @ts-ignore - Body is a readable stream
    await pipeline(response.Body, fileStream);
  }

  private async extractAudio(inputPath: string, outputPath: string): Promise<void> {
    return new Promise((resolve, reject) => {
      ffmpeg(inputPath)
        .output(outputPath)
        .noVideo()              // Strip video track
        .audioFrequency(16000)  // 16kHz is optimized for Whisper
        .audioChannels(1)       // Mono audio
        .format('wav')
        .on('end', () => resolve())
        .on('error', (err) => reject(err))
        .run();
    });
  }

  private cleanup(input: string, output: string) {
    this.logger.log('🧹 Cleaning up temp files...');
    if (fs.existsSync(input)) fs.unlinkSync(input);
    if (fs.existsSync(output)) fs.unlinkSync(output);
  }

  private async deleteFromS3(key: string) {
    try {
      const command = new DeleteObjectCommand({
        Bucket: this.bucketName,
        Key: key,
      });

      await this.s3Client.send(command);
      this.logger.log(`🗑️ Deleted video from S3: ${key}`);
    } catch (error) {
      // We log but don't throw - if deletion fails, it's not critical enough to crash the worker
      this.logger.error(`⚠️ Failed to delete from S3: ${error.message}`);
    }
  }
}