import { IsEmail, IsString, MinLength, IsNotEmpty, Validate } from 'class-validator';
import { IsUniqueEmail } from '../validators/unique-email.validator';
import { PasswordValidator } from 'src/common/validators/password.validator';

export class CreateUserDto {
    @IsString()
    @MinLength(3)
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsEmail()
    @IsNotEmpty()
    @IsUniqueEmail({
        message: 'Email $value is already in use',
    })
    email: string;

    @IsString()
    @Validate(PasswordValidator, {
        message: 'Password must be at least 8 characters long and contain at least one letter, one number, and one special character'
    })
    @IsNotEmpty()
    password: string;

}
