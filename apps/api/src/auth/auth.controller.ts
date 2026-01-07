import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';
import { Response } from 'express';
import { Throttle } from '@nestjs/throttler'; 
import { SignInDto } from "@repo/types"

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('login')
    @HttpCode(HttpStatus.OK)
    @Throttle({ default: { limit: 3, ttl: 60000 } })
    async login(@Body() signinDto: SignInDto) {
        return await this.authService.login(signinDto);
    }

    @Post('refresh-token')
    @HttpCode(HttpStatus.OK)
    @UseGuards(AuthGuard('jwt-refresh'))
    async refreshToken(
        @Req() req, 
        @Res({ passthrough: true }) res: Response
    ) {
        const userId = req.user.sub;
        const oldRefreshToken = req.user.refreshToken;

        const data = await this.authService.refreshTokens(userId, oldRefreshToken);

        res.cookie('session', data.accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 3600 * 1000, // 1 hour
            path: '/',
            sameSite: 'lax',
        });

        if (data.refreshToken) {
            res.cookie('refresh_token', data.refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 7 * 24 * 3600 * 1000, 
                path: '/',
                sameSite: 'lax',
            });
        }

        const isMiddleware = req.headers['x-client-type'] === 'middleware';

        if (isMiddleware) {
            return { 
                accessToken: data.accessToken,
                refreshToken: data.refreshToken
            };
        }

        return { message: 'Refresh successful' };
    }

    @Post('logout')
    @UseGuards(AuthGuard('jwt')) 
    @HttpCode(HttpStatus.OK)
    async logout(@Req() req) {
        const userId = req.user.id; 
        return this.authService.logout(userId);
    }


    @Get('google/callback')
    @UseGuards(AuthGuard('google'))
    async googleAuthRedirect(@Req() req, @Res() res) {
        const user = await this.authService.validateGoogleUser(req.user);
        const tokens = await this.authService.googleLogin(user);

        res.cookie('session', tokens.accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 3600000, // 1 hour
            path: '/',
        });

        res.cookie('refresh_token', tokens.refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 604800000, // 7 days
            path: '/',
        });

        return res.redirect('http://localhost:3000/dashboard');
    }

    @Get('google')
    @UseGuards(AuthGuard('google')) 
    async googleAuth(@Req() req) { /* this async method 'googleAuth' is empty */ }

    
}
