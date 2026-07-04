import { IsEmail, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator'
import { MemberRole } from 'src/generated/prisma/enums'

export class AddMemberDto {
    @IsOptional()
    @IsEmail()
    email!: string
    
    @IsOptional()
    @IsString()
    unitId?: string

    @IsNotEmpty()
    @IsEnum(MemberRole)
    role!: MemberRole
}