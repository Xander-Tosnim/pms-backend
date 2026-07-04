import { Type } from 'class-transformer';
import { IsArray, IsEnum, IsNotEmpty, IsOptional, IsString, ValidateNested } from 'class-validator'
import { PropertyType } from 'src/generated/prisma/enums';
import { CreateUnitDto } from 'src/units/dto/create-unit.dto';

export class CreatePropertyDto {
    @IsString()
    @IsNotEmpty()
    name!: string;
    
    @IsString()
    @IsNotEmpty()
    location!: string;

    @IsString()
    @IsNotEmpty()
    size!: string;

    @IsEnum(PropertyType)
    @IsNotEmpty()
    type!: PropertyType;

    @IsString()
    @IsOptional()
    description?: string;

    @IsArray()
    @IsOptional()
    @ValidateNested({ each: true })
    @Type(() => CreateUnitDto)
    units?: CreateUnitDto[];
}