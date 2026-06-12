import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { JwtGuard } from 'src/auth/jwt.guard';
import { MemberService } from './member.service';
import { AddMemberDto } from './dto/addMember.dto';

@UseGuards(JwtGuard)
@Controller('member')
export class MemberController {
    constructor(private memberService: MemberService) {}

    @Post(':propertyId')
    addMember(
        @Param('propertyId') propertyId: string,
        @Body() dto: AddMemberDto,
        @Req() req: any
    ) {
        return this.memberService.addMember(dto, req.user.id, propertyId);
    }

    @Get(':propertyId')
    getAllMembers(@Param('propertyId') propertyId: string) {
        return this.memberService.getAllMembers(propertyId);
    }
}
