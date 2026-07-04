import { Module } from '@nestjs/common';
import { PropertyController } from './property.controller';
import { PropertyService } from './property.service';
import { UnitsModule } from 'src/units/units.module';

@Module({
  controllers: [PropertyController],
  providers: [PropertyService],
  imports: [UnitsModule]
})
export class PropertyModule {}
