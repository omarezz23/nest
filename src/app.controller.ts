import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { AuthService } from './modules/auth/auth.service.js';
import { UserService } from './modules/user/user.service.js';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
