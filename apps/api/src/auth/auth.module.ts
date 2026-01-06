import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigService } from '@nestjs/config'; // No need to import ConfigModule here
import { RefreshStrategy } from './strategies/refresh.strategy';
import { AccessTokenStrategy } from './strategies/accessToken.strategy';
import { GoogleStrategy } from './strategies/google.strategy';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      global: true,
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_ACCESS_SECRET'),
        signOptions: { 
          expiresIn: configService.get<string>('JWT_EXPIRES_IN', '1h') as any
        },
      }),
    }),
  ],
  providers: [AuthService, RefreshStrategy, AccessTokenStrategy, GoogleStrategy],
  controllers: [AuthController],
})
export class AuthModule {}