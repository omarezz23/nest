import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,

} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { ValidationPipe } from '../../common/pipe/costume.validation.pipe.js';
import { signupDto } from './dto/auth.dto.js';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(@Body(new ValidationPipe()) body: signupDto) {
    const data = await this.authService.login(body);
    return { message: 'Login successful', data };
  }

  @Post('signup')
  async signup(@Body(ValidationPipe) body: signupDto) {
    const data = await this.authService.signup(body);
    return { message: 'Signup successful', data };
  }
}
