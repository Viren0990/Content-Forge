import { PassportStrategy } from "@nestjs/passport";
import { Strategy, ExtractJwt } from "passport-jwt";
import { ForbiddenException, Injectable, } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Request } from "express";

@Injectable()
export class RefreshStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
    constructor(private readonly configService: ConfigService) {
        super({
            jwtFromRequest: ExtractJwt.fromExtractors([
                (request: Request) => {
                    let token = null;
                    token = request?.cookies?.['refresh_token'];
                    if (!token) {
                        token = ExtractJwt.fromAuthHeaderAsBearerToken()(request); 
                    }
                    return token;
                },
            ]),
            secretOrKey: configService.get<string>('REFRESH_TOKEN_SECRET'),
            passReqToCallback: true,
        });
    }

    async validate(req: Request, payload: any) {
        // FIX 2: Manually extract token again to pass to the service
        let refreshToken = req.cookies?.['refresh_token'];
        
        if (!refreshToken) {
            const authHeader = req.get('Authorization');
            refreshToken = authHeader?.split(' ')[1];
        }
        
        if (!refreshToken) throw new ForbiddenException('Refresh token malformed');

        return { ...payload, refreshToken };
    }
}