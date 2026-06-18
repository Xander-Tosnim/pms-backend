import { IsEmail, IsNotEmpty } from 'class-validator';

export class GetMemberByEmailDto {
  @IsEmail()
  @IsNotEmpty()
  email?: string;
}