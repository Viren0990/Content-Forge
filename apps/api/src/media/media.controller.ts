import { Body, Controller, Get, NotFoundException, Param, Post, Req, UseGuards } from '@nestjs/common';
import { MediaService } from './media.service';
import { AuthGuard } from '@nestjs/passport';
import { PreSignedUrl } from './dto/preSignedUrl.dto';
import { PrismaService } from '@repo/database';
import { Throttle } from '@nestjs/throttler'; 

@Controller('media')
export class MediaController {
    constructor(private readonly mediaService:MediaService, private readonly prisma:PrismaService){}

    @Post('presigned-url')
    @UseGuards(AuthGuard('jwt'))
    @Throttle({default: {limit:10, ttl:60000}})
    async getPresignedUrl(@Body() preSignedUrl:PreSignedUrl, @Req() req){
        const userId = req.user.id;
        return this.mediaService.generatePresignedUrl(userId, preSignedUrl);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get(':id')
    async getJobStatus(@Param('id') id: string, @Req() req) {
        const userId = req.user.id;

        const job = await this.prisma.videoJob.findUnique({
        where: { id },
        });

        if (!job) throw new NotFoundException('Job not found');
        
        // Security check: Only owner can see the job
        if (job.userId !== userId) throw new NotFoundException('Access denied');

        return job;
    }
}
