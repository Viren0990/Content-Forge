import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config'
import { AiServiceModule } from './ai-service/ai-service.module';
import { AiServiceService } from './ai-service/ai-service.service';
import { PrismaModule } from '@repo/database';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AiServiceModule,
    PrismaModule
  ],
  controllers: [AppController],
  providers: [AppService, AiServiceService],
})
export class AppModule {}
