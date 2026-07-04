import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from 'src/generated/prisma/client';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt'
import { v4 as uuidv4 } from 'uuid';
import * as crypto from 'crypto';
import { MailService } from 'src/mail/mail.service';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private mailService: MailService,
        private jwt: JwtService,
    ) {}

    // Helper Functions........
    
    private async userToken(userId: string, email: string) {
        const payload = { sub: userId, email };
        const token = await this.jwt.signAsync(payload);
        return { access_token: token };
    }

    private async handleVerificationToken(userId: string, email: string) {
        const token = crypto.randomBytes(32).toString('hex');
        await this.prisma.verificationToken.create({
            data: {
                token,
                userId,
                expiresAt: new Date(Date.now() + 15 * 60 * 1000),
            }
        })
        await this.mailService.sendVerificationEmail(email, token)
        return { message: 'A verification email sent. Please check your mail inbox' }
    }

    private async handleInvitedProperties(userId: string, email: string) {
        const invitations = await this.prisma.invitations.findMany({
            where: { email, status: 'PENDING' }
        });

        if (!invitations.length) return;

        const transactionOps: any[] = [];

        for (const invite of invitations) {
            transactionOps.push(
                this.prisma.property_members.upsert({
                    where: {
                        userId_propertyId: {
                            userId,
                            propertyId: invite.propertyId
                        }
                    },
                    create: {
                        userId,
                        propertyId: invite.propertyId,
                        role: invite.role,
                    },
                    update: {}
                })
            );

            transactionOps.push(
                this.prisma.invitations.update({
                    where: { id: invite.id },
                    data: { status: 'ACTIVE' }
                })
            );

            if (invite.unitId) {
                transactionOps.push(
                    this.prisma.units.update({
                        where: { id: invite.unitId },
                        data: { occupiedBy: userId }
                    })
                );
            }
        }

        await this.prisma.$transaction(transactionOps);
    }

    // ........Helper Functions

    async register(dto: RegisterDto) {
        const existingUser = await this.prisma.users.findUnique({ where: { email: dto.email } });
        if (existingUser) throw new ConflictException('Email is already in use');
        // Password Hashing
        const hashedPassword = await bcrypt.hash(dto.password, 10);
        // User create
        const newUser = await this.prisma.users.create({
            data: {
                id: uuidv4(),
                name: dto.name,
                phone: dto.phone,
                email: dto.email,
                password: hashedPassword
            } as Prisma.usersCreateInput
        });

        await this.handleInvitedProperties(newUser.id, newUser.email);
        return { message: 'Account has been created' }
    }

    async getMe(userId: string) {
        const user = await this.prisma.users.findUnique({
            where: { id: userId },
            select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                role: true,
            }
        });
        return user;
    }

    async login(dto: LoginDto) {
        // Email check
        const user = await this.prisma.users.findUnique({ where: { email: dto.email } });
        if (!user) throw new UnauthorizedException('Invalid Credentials');
        // Password check
        const passwordMatch = await bcrypt.compare(dto.password, user.password);
        if (!passwordMatch) throw new UnauthorizedException('Invalid Credentials');
        // Token return
        return this.handleVerificationToken(user.id, user.email);
    }

    async verify(token: string) {
        const userVerification = await this.prisma.verificationToken.findUnique({ where: { token } });
        if (!userVerification) throw new UnauthorizedException('Wrong Token!')
        if (userVerification.isVerified) throw new UnauthorizedException('Token already used')
        if (userVerification.expiresAt.getTime() < Date.now()) throw new UnauthorizedException('Token expired')
        await this.prisma.verificationToken.update({ where: { token }, data: { isVerified: true } });
        const user = await this.prisma.users.findUnique({ where: { id: userVerification.userId } });
        return this.userToken(user!.id, user!.email)
    }
}
