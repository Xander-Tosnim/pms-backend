import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { PropertyService } from './property.service';
import { JwtGuard } from 'src/auth/jwt.guard';
import { CreatePropertyDto } from './dto/create-property.dto';

@UseGuards(JwtGuard)
@Controller('property')
export class PropertyController {
    constructor( private propertyService: PropertyService ) {}

    @Post()
    createProperty(@Req() req: any, @Body() dto: CreatePropertyDto) {
        return this.propertyService.createProperty(dto, req.user.id)
    }
}
