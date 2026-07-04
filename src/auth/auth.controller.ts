import { Body, Controller, Get, Post, Query, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtGuard } from './jwt.guard';
import { MailService } from 'src/mail/mail.service';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService, private mailService: MailService) { }

    @Post('register')
    register(@Body() dto: RegisterDto) {
        return this.authService.register(dto);
    }

    @Post('login')
    login(@Body() dto: LoginDto) {
        return this.authService.login(dto);
    }

    @Get('verify')
    verify(@Query('token') token: string) {
        return this.authService.verify(token);
    }

    @UseGuards(JwtGuard)
    @Get('me')
    getMe(@Req() req: any) {
        return this.authService.getMe(req.user.id);
    }

    @Get('test-mail')
    testMail() {
        return this.mailService.testConnection();
    }
}
