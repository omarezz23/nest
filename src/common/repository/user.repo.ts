
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, UpdateQuery } from 'mongoose';
import { User } from '../../models/user.model.js';

@Injectable()
export class UserRepository {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
  ) {}

  async create(data: Partial<User>) {
    return this.userModel.create(data);
  }

  async findOne(filter: Partial<User>) {
    return this.userModel.findOne(filter);
  }

  async findAll(filter: Partial<User> = {}) {
    return this.userModel.find(filter);
  }

  async findById(id: string) {
    return this.userModel.findById(id);
  }

  async update(
    filter: Partial<User>,
    data: UpdateQuery<User>,
  ) {
    return this.userModel.findOneAndUpdate(filter, data, {
      new: true,
    });
  }

  async delete(filter: Partial<User>) {
    return this.userModel.findOneAndDelete(filter);
  }
}
