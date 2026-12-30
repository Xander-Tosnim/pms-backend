import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { PropertyModule } from './property/property.module';
import { MemberModule } from './member/member.module';
import { MailModule } from './mail/mail.module';
import { UnitsModule } from './units/units.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule, AuthModule, PropertyModule, MemberModule, MailModule, UnitsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
