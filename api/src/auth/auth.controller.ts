import { BadRequestException, Body, ClassSerializerInterceptor, Controller, Get, HttpCode, HttpException, HttpStatus, Post, Request, UseInterceptors } from '@nestjs/common';
import { UserDTO, UserWithoutPassword } from '../user/user.dto';
import { UserService } from '../user/user.service';
import { AuthService } from './auth.service';
import { JwtKeyService } from './jwt-keys';
import { UserLoginPayload } from './payload/login.payload';
import { Public } from './decorator/public.decorator';
import { ApiOkResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { CurrentUser } from './decorator/current-user.decorator';
import { User } from '@/user/user.schema';
import { UserInterceptor } from '@user/interceptor/user.interceptor';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService, 
        private readonly jwtKeyService: JwtKeyService
    ) {}

    
    @Public()
    @Post("login")
    @HttpCode(HttpStatus.OK)
    async login (
        @Body() user: UserLoginPayload,
        @Request() req,
        // set cookie via response passthrough
    ) {
        console.log(user);
        const tokenObj = await this.authService.login(user, {
            algorithm: "RS256",
            privateKey: await this.jwtKeyService.getPrivKey(),
            expiresIn: "10d"
        });

        // set cookie on response
        try {
            const res = req.res;
            const cookieOptions = {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                path: '/',
                maxAge: 10 * 24 * 60 * 60 * 1000 // 10 days
            } as any;
            res.cookie('auth_token', tokenObj.access_token, cookieOptions);
        } catch (e) {
            // if setting cookie fails, continue returning token in body
            console.warn('Failed to set cookie for login', e);
        }

        return { status: 'ok' };
    }

    
    @Public()
    @UseInterceptors(UserInterceptor)
    @Post("create")
    @ApiOkResponse({ type: UserWithoutPassword })
    async create (
        @Body() createUser: UserDTO,
        @Request() req,
    ) {
        const newUser = await this.authService.register(createUser);

        const tokenObj = await this.authService.generateToken(
            newUser.id ?? newUser._id,
            newUser.username,
            {
                algorithm: "RS256",
                privateKey: await this.jwtKeyService.getPrivKey(),
                expiresIn: "10d"
            }
        );

        try {
            const res = req.res;
            const cookieOptions = {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                path: '/',
                maxAge: 10 * 24 * 60 * 60 * 1000
            } as any;
            res.cookie('auth_token', tokenObj.access_token, cookieOptions);
        } catch (e) {
            console.warn('Failed to set cookie for registration', e);
        }

        return newUser;
    }

    @Get("whoami")
    @UseInterceptors(UserInterceptor)
    @ApiOkResponse({
        description: 'Return current user',
        type: UserDTO,
    })
    @ApiUnauthorizedResponse({
        description: 'User unauthorized',
    })
    async whoAmI (
        @CurrentUser() currUser: User
    ): Promise<UserDTO> {
        return currUser;
    }

    @Post("logout")
    @HttpCode(HttpStatus.OK)
    async logout (
        @Request() req,
    ) {
        try {
            const res = req.res;
            res.clearCookie('auth_token', { path: '/' });
        } catch (e) {
            console.warn('Failed to clear cookie for logout', e);
        }
        return { status: 'ok' };
    }
}
