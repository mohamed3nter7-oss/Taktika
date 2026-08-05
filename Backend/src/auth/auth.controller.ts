import { Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}
     @Post('signup')
    signup(): string {
        return 'I am signing up';
    }

    @Post('signin')
    signin(): string {
        return 'I am signing in';
    }
}