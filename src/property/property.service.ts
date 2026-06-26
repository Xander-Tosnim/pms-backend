import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { MemberRole } from 'src/generated/prisma/enums';

@Injectable()
export class PropertyService {
    constructor(private prisma: PrismaService) { }

    async createProperty(dto: CreatePropertyDto, userId: string) {
        const newProperty = await this.prisma.properties.create({
            data: {
                userId: userId,
                name: dto.name,
                location: dto.location,
                size: dto.size,
                type: dto.type,
                description: dto.description
            }
        });

        await this.prisma.property_members.create({
            data: {
                userId,
                propertyId: newProperty.id,
                role: MemberRole.OWNER
            }
        });

        return newProperty;
    }

    async getAllProperty(userId: string) {
        const propertiesByUser = await this.prisma.properties.findMany({ where: { userId: userId } })
        return propertiesByUser;
    }

    async getPropertyById(id: string) {
        const propertyById = await this.prisma.properties.findUnique({
            where: { id },
            include: {
                property_members: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                                phone: true
                            }
                        }
                    }
                },
                invitations: {
                    where: { status: 'PENDING'},
                    select: {
                        email: true,
                        role: true,
                        rentAmount: true,
                        status: true
                    }
                }
            }
            
        })

        if (!propertyById) throw new NotFoundException('Property not found');
        return propertyById;
    }
}
