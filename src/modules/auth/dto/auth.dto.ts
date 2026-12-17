import {
  Allow,
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsStrongPassword,
  Length,
  Max,
  Min,
} from 'class-validator';

import { ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';

@ValidatorConstraint()
export class compareConstraint implements ValidatorConstraintInterface {
  validate(text: string, validationArguments: ValidationArguments) {
    return text.length > validationArguments.constraints[0] && text.length < validationArguments.constraints[1];
  }
}

export class signupDto {
    @Length(5,52, {message: 'Username must be between 5 and 52 characters'})
  @IsNotEmpty()
  username: string;

  @IsEmail()
  email: string;
  @Max(150)
  @Min(2)
  @IsNumber()
  @IsOptional()
  age?: number;

  @IsStrongPassword({minUppercase:2},{message: 'Password must contain at least 2 uppercase letters'})
  password: string;
  @Allow()
  confirmPassword: string;
}
