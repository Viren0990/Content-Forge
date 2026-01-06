import { Module } from '@nestjs/common';
import { JobsController } from './jobs.controller';
import { JobsService } from './jobs.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ClientsModule.registerAsync([ 
      {
        name: 'VIDEO_QUEUE_SERVICE',      
        useFactory: async (configService: ConfigService) => ({
          transport: Transport.RMQ,
          options: {
            urls: [configService.getOrThrow<string>('RABBITMQ_URL')], 
            queue: 'video_processing_queue',
            queueOptions: {
              durable: true,
            },
          },
        }),
        inject: [ConfigService],      
      },
    ]),
  ],
  controllers: [JobsController],
  providers: [JobsService]
})
export class JobsModule {}
