import { Body, Controller, Delete, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { UnitsService } from './units.service';
import { JwtGuard } from 'src/auth/jwt.guard';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';

@UseGuards(JwtGuard)
@Controller('units')
export class UnitsController {
    constructor( private unitsService: UnitsService ) {}

    @Post(':propertyId')
    createUnits(@Param('propertyId') propertyId: string, @Body() dto: CreateUnitDto[]) {
        return this.unitsService.createUnits(propertyId, dto)
    }

    @Patch(':unitId')
    updateUnit(@Param('unitId') unitId: string, @Body() dto: UpdateUnitDto) {
        return this.unitsService.updateUnit(unitId, dto);
    }

    @Delete(':unitId')
    deleteUnit(@Param('unitId') unitId: string) {
        return this.unitsService.deleteUnit(unitId);
    }
}
