import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';
import { MemberService } from 'src/member/member.service';
import { MemberRole } from 'src/generated/prisma/enums';

@Injectable()
export class UnitsService {
    constructor(
        private prisma: PrismaService,
        private memberService: MemberService
    ) { }

    async createUnits(propertyId: string, units: CreateUnitDto[]) {
        const property = await this.prisma.properties.findUnique({
            where: { id: propertyId },
            select: { userId: true }
        });

        if (!property) throw new NotFoundException('Property Not Found');

        const createdUnits: any[] = [];

        for (const unit of units) {
            const createdUnit = await this.prisma.units.create({
                data: {
                    propertyId,
                    name: unit.name,
                    floor: unit.floor,
                    state: unit.state,
                    rentAmount: unit.rentAmount ? Number(unit.rentAmount) : null,
                }
            });
            createdUnits.push(createdUnit);
            if (!unit.occupiedBy) continue;
            const occupiedByEmail = unit.occupiedBy.trim().toLowerCase();
            const existingUser = await this.prisma.users.findUnique({
                where: { email: occupiedByEmail }
            });
            if (existingUser) {
                await this.prisma.units.update({
                    where: { id: createdUnit.id },
                    data: { occupiedBy: existingUser.id }
                });
                const existingMember = await this.prisma.property_members.findFirst({
                    where: {
                        userId: existingUser.id,
                        propertyId
                    }
                });
                if (!existingMember) {
                    await this.memberService.addMember(
                        {
                            email: existingUser.email,
                            unitId: createdUnit.id,
                            role: MemberRole.TENANT
                        },
                        property.userId,
                        propertyId
                    );
                }
                continue;
            }
            await this.memberService.addMember(
                {
                    email: occupiedByEmail,
                    unitId: createdUnit.id,
                    role: MemberRole.TENANT
                },
                property.userId,
                propertyId
            );
        }

        return createdUnits;
    }

    async updateUnit(unitId: string, dto: UpdateUnitDto) {
        return this.prisma.units.update({ where: { id: unitId }, data: { ...dto } });
    }

    async deleteUnit(unitId: string) {
        return this.prisma.units.delete({ where: { id: unitId } });
    }
}
