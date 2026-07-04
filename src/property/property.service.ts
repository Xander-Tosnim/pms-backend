import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { MemberRole } from 'src/generated/prisma/enums';
import { UnitsService } from 'src/units/units.service';

@Injectable()
export class PropertyService {
    constructor(
        private prisma: PrismaService,
        private unitsService: UnitsService
    ) {}

    async createProperty(dto: CreatePropertyDto, userId: string) {
        const { units, ...propertyData } = dto;
        const newProperty = await this.prisma.properties.create({
            data: { userId, ...propertyData }
        });

        await this.prisma.property_members.create({
            data: { userId, propertyId: newProperty.id, role: MemberRole.OWNER }
        });

        if(units && units.length > 0) await this.unitsService.createUnits(newProperty.id, units);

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
                        status: true,
                        unitId:true
                    }
                },
                units: {
                    select: {
                        id: true,
                        name: true,
                        floor: true,
                        state: true,
                        rentAmount: true,
                        occupiedBy: true,
                        tenant: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                                phone: true
                            }
                        }
                    }
                }
            }
            
        })

        if (!propertyById) throw new NotFoundException('Property not found');
        return propertyById;
    }
}
