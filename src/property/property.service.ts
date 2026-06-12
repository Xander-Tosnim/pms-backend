import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePropertyDto } from './dto/create-property.dto';

@Injectable()
export class PropertyService {
    constructor( private prisma: PrismaService ) {}

    async createProperty(dto: CreatePropertyDto, userId: string) {
        const newProperty = await this.prisma.properties.create({
            data: {
                userId:     userId,
                name:       dto.name,
                location:   dto.location,
                size:       dto.size,
                type:       dto.type,
                description:dto.description
            }
        });
        return newProperty;
    }
}
