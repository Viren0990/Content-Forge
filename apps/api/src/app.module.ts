import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from '@repo/database';
import { UsersModule } from './users/users.module';
import { ConfigModule } from '@nestjs/config';
import { MediaModule } from './media/media.module';
import { JobsModule } from './jobs/jobs.module';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { UserThrottlerGuard } from './common/user-throttler.guard';

@Module({
  imports: [AuthModule, PrismaModule, UsersModule, ConfigModule.forRoot({
    isGlobal: true,
  }), 
  ThrottlerModule.forRoot([{
    ttl: 60000, 
    limit: 10,
  }]),
  MediaModule, JobsModule],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: UserThrottlerGuard
    }
  ],
})
export class AppModule {}
