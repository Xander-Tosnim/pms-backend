import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AddMemberDto } from './dto/addMember.dto';
import { GetMemberByEmailDto } from './dto/getMemberByEmail.dto';
import { InviteStatus, MemberRole } from 'src/generated/prisma/enums';
import { MailService } from 'src/mail/mail.service';

@Injectable()
export class MemberService {
    constructor(
        private prisma: PrismaService,
        private mailService: MailService
    ) { }

    async addMember(dto: AddMemberDto, ownerId: string, propertyId: string) {

        // Property confirmation
        const property = await this.prisma.properties.findUnique({ where: { id: propertyId } });
        if (!property) throw new NotFoundException('Propery Not Found');
        if (property.userId !== ownerId) throw new ForbiddenException('You do not own this property');
        if (dto.userId) {
            // User confirmation
            const isUser = await this.prisma.users.findUnique({ where: { id: dto.userId } });
            if (!isUser) throw new NotFoundException('User Not Found!')
            const newMember = await this.prisma.property_members.create({
                data: {
                    userId: dto.userId,
                    propertyId: propertyId,
                    rentAmount: dto.rentAmount ?? null,
                    role: dto.role
                }
            });
            return newMember;
        } else {
            if (!dto.email) throw new BadRequestException('Email is required to invite a member');
            const invitedMember = await this.prisma.invitations.create({
                data: {
                    email: dto.email,
                    propertyId: propertyId,
                    role: dto.role,
                    rentAmount: dto.rentAmount ?? null
                }
            });
            await this.mailService.sendInvitationEmail(dto.email);
            return invitedMember;
        }
    }

    async getAllMembersOfProperty(propertyId: string) {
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

    async getMemberByEmail(dto: GetMemberByEmailDto) {
        return this.prisma.users.findUnique({
            where: { email: dto.email },
            select: {
                id: true,
                name: true,
                phone: true
            }
        })
    }

    async getAllMembersByOwner(ownerId: string) {
        return this.prisma.property_members.findMany({
            where: {
                property: { userId: ownerId },
                role: { not: MemberRole.OWNER }
            },
            orderBy: {
                createdAt: 'desc'
            },
            include: {
                property: {
                    select: {
                        id: true,
                        name: true,
                        location: true,
                    }
                },
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true,
                    }
                }
            }
        });
    }
}
