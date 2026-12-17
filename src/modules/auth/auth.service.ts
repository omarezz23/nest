import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { User } from '../../models/user.model.js';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class AuthService {
    constructor (private configService:ConfigService,
      @InjectModel(User.name) private readonly userModel: Model<User>
    ){

    }
  async login(body: any) {
    return {
      message: 'Login successful',
      data: body,
    };
  }

  async signup(body: any) {
    return {
      message: 'Signup successful',
      data: body,
    };
  }
}
