import { IsEnum, IsInt, IsNumber, IsOptional, IsString } from 'class-validator'
import { UnitState } from 'src/generated/prisma/enums';


export class UpdateUnitDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsInt()
    @IsOptional()
    floor?: number;

    @IsEnum(UnitState)
    @IsOptional()
    state?: UnitState;

    @IsNumber()
    @IsOptional()
    rentAmount?: number;

    @IsString()
    @IsOptional()
    occupiedBy?: string;
}