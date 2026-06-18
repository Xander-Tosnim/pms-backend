import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator'
import { MemberRole } from 'src/generated/prisma/enums'

export class AddMemberDto {
    @IsNotEmpty()
    @IsString()
    userId!: string

    @IsOptional()
    @IsNumber()
    rentAmount?: number

    @IsNotEmpty()
    @IsEnum(MemberRole)
    role!: MemberRole
}