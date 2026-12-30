import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator'
import { MemberRole } from 'src/generated/prisma/enums'

export class AddMemberDto {
    @IsOptional()
    @IsEmail()
    email!: string
    
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    userId?: string

    @IsEnum(MemberRole)
    role!: MemberRole

    @IsOptional()
    @IsString()
    unitId?: string;
}