import { Controller } from '@nestjs/common';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @EventPattern('video.uploaded')
  async handleVideoUpload(@Payload() data: any, @Ctx() context: RmqContext) {
    console.log(`⚡ Received Job: ${data.jobId}`);
    console.log(`   File: ${data.s3Key}`);

    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();

    try {
      await this.appService.processVideo(data);


      channel.ack(originalMsg);
      console.log(`✅ Job ${data.jobId} Completed`);

    } catch (error) {
      console.error(`❌ Job Failed:`, error);
      channel.ack(originalMsg);
    }
  }
}