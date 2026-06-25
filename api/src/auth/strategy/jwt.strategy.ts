import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { Request } from "express";
import { AuthService, Payload } from "../auth.service";
import { JwtKeyService } from "../jwt-keys";
import * as fs from "fs";
import * as path from "path";

const OPENAPI_PUBLIC_KEY = process.env.GENERATE_OPENAPI === 'true' && process.env.JWT_PUBLIC_KEY
    ? Buffer.from(process.env.JWT_PUBLIC_KEY, 'utf8')
    : null;


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, "jwt") {
    constructor(
        private readonly configService: ConfigService,
        private readonly jwtKeyService: JwtKeyService,
        private readonly authService: AuthService
    ) {
        super({
            jwtFromRequest: (req: Request) => {
                const fromCookie = req.headers?.cookie
                    ?.split(';')
                    .reduce<Record<string, string>>((acc, c) => {
                        const [key, ...rest] = c.trim().split('=');
                        acc[key] = rest.join('=');
                        return acc;
                    }, {})['auth_token'];
                if (fromCookie) return fromCookie;
                return ExtractJwt.fromAuthHeaderAsBearerToken()(req);
            },
            ignoreExpiration: false,
            secretOrKey: OPENAPI_PUBLIC_KEY ?? fs.readFileSync(path.join(process.cwd(), "./jwtRS256.key")),
            algorithms: ["RS256"]
        })
    }

    async validate(payload: Payload) {
        const user = await this.authService.validateUserPayload(payload);
        if (!user) throw new HttpException('Invalid Token', HttpStatus.UNAUTHORIZED);

        return user;

    }
}