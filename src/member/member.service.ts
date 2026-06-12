import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AddMemberDto } from './dto/addMember.dto';

@Injectable()
export class MemberService {
    constructor(private prisma: PrismaService) { }

    async addMember(dto: AddMemberDto, ownerId: string, propertyId: string) {
        // User confirmation
        const isUser = await this.prisma.users.findUnique({ where: { id: dto.userId } });
        if (!isUser) throw new NotFoundException('User Not Found!')
        // Property confirmation
        const isProperty = await this.prisma.properties.findUnique({ where: { id: propertyId } });
        if (!isProperty) throw new NotFoundException('Propery Not Found');
        if (isProperty.userId !== ownerId) throw new ForbiddenException('You do not own this property');
        const newMember = await this.prisma.property_members.create({
            data: {
                userId: dto.userId,
                propertyId: propertyId,
                role: dto.role
            }
        });
        return newMember;
    }

    async getAllMembers(propertyId: string) {
        return this.prisma.property_members.findMany({
            where: { propertyId },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true,
                        role: true,
                        createdAt: true
                    }
                }
            }
        });
    }
}
