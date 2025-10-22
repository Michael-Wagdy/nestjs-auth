import { IsEmail, IsUrl, IsOptional, IsString, MinLength, minLength } from 'class-validator';
import { IsUniqueEmail } from '../validators/unique-email.validator';

export class CreateUserDto {
    @IsString()
    @MinLength(3)
    name: string;

    @IsString()
    @IsEmail()
    @IsUniqueEmail({
        message: 'Email $value is already in use',
    })
    email: string;

    @IsString()
    @MinLength(6, {
        message: 'Password must be at least 6 characters long',
    })
    password: string;

}
