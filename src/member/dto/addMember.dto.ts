import { IsEnum, IsNotEmpty, IsString } from 'class-validator'
import { MemberRole } from 'src/generated/prisma/enums'

export class AddMemberDto {
    @IsNotEmpty()
    @IsString()
    userId!: string

    @IsNotEmpty()
    @IsEnum(MemberRole)
    role!: MemberRole
}