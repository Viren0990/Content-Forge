import { ForbiddenException, Injectable, Res, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { SignInDto } from '@repo/types';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ){}

    async getTokens(userid: string, email: string, name: string) {
        const payload = { sub: userid, email, name };

        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(payload, {
                secret: this.configService.get<string>('JWT_SECRET'),
                expiresIn: this.configService.get<string>('JWT_EXPIRES_IN') as any,
            }),
            this.jwtService.signAsync(payload, {
                secret: this.configService.get<string>('REFRESH_TOKEN_SECRET'),
                expiresIn: this.configService.get<string>('REFRESH_TOKEN_EXPIRES_IN') as any,
            }),
        ]);

        return { accessToken, refreshToken };
    }

    async logout(userId: string) {
        await this.usersService.update(userId, { hashedRefreshToken: null });
        return { success: true };
    }

    async login(signinDto: SignInDto){
        const { email, password } = signinDto;

        try{
            const userResult = await this.usersService.findByEmail(email); 

            if(!userResult || !await bcrypt.compare(password, userResult.password)){
                throw new UnauthorizedException('Login failed');
            }

           const { accessToken, refreshToken } = await this.getTokens(
                userResult.id, 
                userResult.email, 
                userResult.name
            );

            await this.updateRefreshToken(userResult.id, refreshToken);

            return { success: true, accessToken, refreshToken };

        }catch(error){
            throw new UnauthorizedException('Login failed');
        }
    }

    async updateRefreshToken(userId: string, refreshToken: string) {
        const hash = await bcrypt.hash(refreshToken, 10);
        await this.usersService.update(userId, { hashedRefreshToken: hash });
    }

    async refreshTokens(userId: string, refreshToken: string) {
        const res = await this.usersService.findById(userId);   //I modified findByID method to also return hashedRefreshToken   

        if (!res.success || !res.user.hashedRefreshToken) {
            throw new ForbiddenException('Access Denied');
        }   

        const tokenMatches = await bcrypt.compare(refreshToken, res.user.hashedRefreshToken);

        if (!tokenMatches) {
            throw new ForbiddenException('Access Denied');
        }

        const { accessToken, refreshToken: newRefreshToken } = await this.getTokens(
            res.user.id, 
            res.user.email, 
            res.user.name
        );

        await this.updateRefreshToken(res.user.id, newRefreshToken);

        return { accessToken, refreshToken: newRefreshToken };
    }

    async googleLogin(user: any) {
        const tokens = await this.getTokens(user.id, user.email, user.name);

        await this.updateRefreshToken(user.id, tokens.refreshToken);

        return {
        message: 'User information from google',
        user: user,
        ...tokens, 
        };
    }

    async validateGoogleUser(googleUser: any) {
      const user = await this.usersService.findByEmail(googleUser.email);
      if (user) {
        return user; 
      }
 
      console.log('User not found. Creating new user...');
      
      const newUser = await this.usersService.createUser({
        email: googleUser.email,
        name: googleUser.name,
        password: Math.random().toString(36).slice(-8), 
      });

      return newUser.user;
    }

}
