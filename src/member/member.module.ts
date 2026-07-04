import { Module } from '@nestjs/common';
import { MemberController } from './member.controller';
import { MemberService } from './member.service';
import { MailModule } from 'src/mail/mail.module';


@Module({
  controllers: [MemberController],
  providers: [MemberService],
  imports: [MailModule],
  exports: [MemberService]
})
export class MemberModule {}
