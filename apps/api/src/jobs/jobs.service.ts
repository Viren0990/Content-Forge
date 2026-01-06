import { Inject, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { PrismaService } from '@repo/database';
import { CreateJob } from '@repo/types';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class JobsService {
    constructor(
        private readonly prisma:PrismaService,
        @Inject('VIDEO_QUEUE_SERVICE') private readonly rabbitClient:ClientProxy,
    ){}

    async createJob(userId: string, createJob:CreateJob) {
        const originalName = createJob.originalName, s3Key = createJob.s3Key;
        const newJob = await this.prisma.videoJob.create({
        data: { userId, originalName, s3Key, status: 'PENDING' },
        });

        try {
        await lastValueFrom(
            this.rabbitClient.emit('video.uploaded', {
            jobId: newJob.id,
            s3Key: newJob.s3Key,
            userId: newJob.userId
            })
        );
        
        return newJob; 

        } catch (error) {
        console.error("RabbitMQ failed. Rolling back DB status.", error);

        await this.prisma.videoJob.update({
            where: { id: newJob.id },
            data: { status: 'FAILED' } 
        });

        throw error;
    }
  }

  async getJob(id:string, userId:string){
        const job = await this.prisma.videoJob.findUnique({
            where: { id },
        });
        
        if (!job) throw new NotFoundException('Job not found');
        if (job.userId !== userId) throw new NotFoundException('Access denied');
    
        return job;
  }

  async getAllJobs(userId:string){
    const jobs = await this.prisma.videoJob.findMany({
        where: {
            userId
        }
    });

    if(!jobs){
        throw new NotFoundException('Access Denied');
    }

    return jobs;
  }
}