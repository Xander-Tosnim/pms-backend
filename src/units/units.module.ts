import { Module } from '@nestjs/common';
import { UnitsController } from './units.controller';
import { UnitsService } from './units.service';
import { MemberModule } from 'src/member/member.module';

@Module({
  controllers: [UnitsController],
  providers: [UnitsService],
  exports: [UnitsService],
  imports: [MemberModule]
})
export class UnitsModule {}
