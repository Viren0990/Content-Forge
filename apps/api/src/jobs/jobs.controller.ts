import { Controller, UseGuards, Body, Req, Post, NotFoundException, Param, Get } from '@nestjs/common';
import { JobsService } from './jobs.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateJob } from '@repo/types';
import { PrismaService } from '@repo/database';

@Controller('jobs')
export class JobsController {
    constructor(private readonly jobsService:JobsService, private readonly prisma:PrismaService){}

    @Post()
    @UseGuards(AuthGuard('jwt'))
    async createjob(@Body() createJob:CreateJob, @Req() req){
        return this.jobsService.createJob(req.user.id, createJob);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get(':id')
    async getJobStatus(@Param('id') id: string, @Req() req) {
        return this.jobsService.getJob(id, req.user.id);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get()
    async getAll(@Req() req){
        return this.jobsService.getAllJobs(req.user.id);
    }
} 
