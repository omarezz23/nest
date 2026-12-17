import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';


@Injectable()
export class ValidationPipe implements PipeTransform {
  constructor(
    private readonly passwordField: string = 'password',
    private readonly confirmPasswordField: string = 'confirmpassword',
    private readonly fullNameField: string = 'fullname',
  ) {}

  transform(value: any, metadata: ArgumentMetadata) {
    if (value[this.passwordField] !== value[this.confirmPasswordField]) {
      throw new BadRequestException('Passwords do not match');
    }

    const [firstname, lastname] = value[this.fullNameField].trim().split(/\s+/);

    value.firstname = firstname;
    value.lastname = lastname;

    value.password = value.password || null;

    return value;
  }
}

