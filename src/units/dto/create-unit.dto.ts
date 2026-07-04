import { IsEmail, IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator'
import { UnitState } from 'src/generated/prisma/enums';


export class CreateUnitDto {
    @IsString()
    @IsNotEmpty()
    name!: string;
    
    @IsString()
    @IsOptional()
    propertyId?: string;

    @IsInt()
    @IsOptional()
    floor?: number;

    @IsEnum(UnitState)
    @IsOptional()
    state?: UnitState;

    @IsNumber()
    @IsOptional()
    rentAmount?: number;

    @IsEmail()
    @IsOptional()
    occupiedBy?: string;
}