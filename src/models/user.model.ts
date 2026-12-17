
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { GenderEnum, providerEnum, roleEnum } from '../common/enum/enums.js';



export type UserDocument = HydratedDocument<User>;

@Schema({
  collection: 'users',
  timestamps: true,
  strict: true,
  strictQuery: true,
  autoIndex: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
})
export class User {
  @Prop({
    type: String,
    minlength: 3,
    maxlength: 30,
    required: true,
  })
  firstname: string;

  @Prop({
    type: String,
    minlength: 3,
    maxlength: 30,
    required: true,
  })
  lastname: string;

  @Prop({
    type: String,
    minlength: 5,
    maxlength: 50,
    required: true,
    unique: true,
  })
  email: string;

  @Prop({
    type: String,
    required: function (this: User) {
      return this.provider === providerEnum.SYSTEM;
    },
  })
  password?: string;

  @Prop({ type: String, default: null })
  phone: string | null;

  @Prop({ type: Date, default: null })
  dob: Date | null;

  @Prop({ type: Date })
  confirmEmail?: Date;

  @Prop({ type: String, default: null })
  image: string | null;

  @Prop({ type: String, default: null })
  coverImage: string | null;

  @Prop({
    type: Number,
    enum: Object.values(GenderEnum).filter(
      (value) => typeof value === 'number',
    ),
    default: GenderEnum.MALE,
  })
  gender: GenderEnum;

  @Prop({
    type: Number,
    enum: Object.values(roleEnum).filter(
      (value) => typeof value === 'number',
    ),
    default: roleEnum.USER,
  })
  role: roleEnum;

  @Prop({
    type: Number,
    enum: Object.values(providerEnum).filter(
      (value) => typeof value === 'number',
    ),
    default: providerEnum.SYSTEM,
  })
  provider: providerEnum;

  @Prop({ type: String })
  otp?: string;

  @Prop({ type: Date })
  changeCredentialsTime?: Date;

 
  fullName?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
