import { GenderEnum, providerEnum, roleEnum } from "../enum/enums.js";



export interface IUser {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  phone: string;
  dob: Date;
  confirmEmail: boolean;
  image?: string;
  coverImage?: string;
  gender: GenderEnum;
  provider: providerEnum;
  role: roleEnum;
}
