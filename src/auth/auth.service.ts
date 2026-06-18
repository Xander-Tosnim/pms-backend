import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from 'src/generated/prisma/client';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt'
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwt: JwtService,
    ) { }

    private async userToken(userId: string, email: string) {
        const payload = { sub: userId, email };
        const token = await this.jwt.signAsync(payload);
        return { access_token: token };
    }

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
        })
        return this.userToken(newUser.id, newUser.email);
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
        return this.userToken(user.id, user.email);
    }
}
