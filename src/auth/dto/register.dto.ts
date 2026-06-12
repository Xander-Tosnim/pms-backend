import { IsEmail, IsNotEmpty, IsPhoneNumber, IsString, MinLength } from 'class-validator'

export class RegisterDto {
    @IsString()
    @IsNotEmpty()
    name!: string;

    @IsPhoneNumber()
    @IsNotEmpty()
    phone!: string;

    @IsEmail()
    @IsNotEmpty()
    email!: string;

    @IsString()
    @MinLength(8)
    @IsNotEmpty()
    password!: string;
} 