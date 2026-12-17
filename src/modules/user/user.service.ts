import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
    async getProfile() {
    return {
      id: 1,
      name: 'Omar',
      email: 'omar@example.com',
      role: 'USER',
    };
  }
}
