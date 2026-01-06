import { Module } from '@nestjs/common';
import { AiServiceService } from './ai-service.service';

@Module({
  providers: [AiServiceService]
})
export class AiServiceModule {}
