import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { v4 as uuidv4 } from 'uuid'; 
import { PreSignedUrl } from './dto/preSignedUrl.dto';
import { PrismaService } from '@repo/database';

@Injectable()
export class MediaService {
    private readonly s3Client: S3Client;
    private readonly bucketName: string;
    private readonly DAILY_LIMIT = 3;
    
    constructor(private readonly configService:ConfigService, private readonly prisma:PrismaService){
        this.bucketName = this.configService.getOrThrow<string>('AWS_BUCKET_NAME');

        this.s3Client = new S3Client({
            region: this.configService.getOrThrow('AWS_REGION'),
            credentials: {
                accessKeyId: this.configService.getOrThrow('AWS_ACCESS_KEY_ID'),
                secretAccessKey: this.configService.getOrThrow('AWS_SECRET_ACCESS_KEY')
            },

            endpoint: this.configService.get('AWS_ENDPOINT'),
            forcePathStyle: true
        });
    }

    async generatePresignedUrl(userId:string, preSignedUrl: PreSignedUrl){
        await this.checkandIncrementLimit(userId);
        try{
            const key = `${userId}/${uuidv4()}-${preSignedUrl.fileName}`;

            const command = new PutObjectCommand({
                Bucket: this.bucketName,
                Key: key,
                ContentType: preSignedUrl.contentType
            });

            const url = await getSignedUrl(this.s3Client, command, { expiresIn: 900});
            const fileName = preSignedUrl.fileName;
            return {
                url,
                key,
                fileName,
            }
        }catch(error){
            console.error('S3 Presign Error:', error);
            throw new InternalServerErrorException('Could not generate upload URL');
        }
    }

    private async checkandIncrementLimit(userId:string){
        const user = await this.prisma.user.findUnique({ where: { id: userId } });
        
        if (!user) throw new BadRequestException('User not found');

        const now = new Date();
        const lastUpload = new Date(user.lastUploadDate);
        const isNewDay = now.toDateString() !== lastUpload.toDateString();
        let currentCount = user.uploadCount;

        if (isNewDay) {
            currentCount = 0;
        }

        if (currentCount >= this.DAILY_LIMIT) {
            throw new BadRequestException(
                `Daily limit reached. You can upload again tomorrow.`
            );
        }

        await this.prisma.user.update({
            where: { id: userId },
            data: {
                uploadCount: currentCount + 1,
                lastUploadDate: now,
            },
        });
    }
}