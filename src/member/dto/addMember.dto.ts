import { IsEmail, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator'
import { MemberRole } from 'src/generated/prisma/enums'

export class AddMemberDto {
    @IsOptional()
    @IsString()
    userId?: string
    
    @IsOptional()
    @IsEmail()
    email?: string

    @IsOptional()
    @IsNumber()
    rentAmount?: number

    @IsNotEmpty()
    @IsEnum(MemberRole)
    role!: MemberRole
}