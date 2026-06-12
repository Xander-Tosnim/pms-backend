import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator'
import { PropertyType } from 'src/generated/prisma/enums';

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
    description!: string;
}