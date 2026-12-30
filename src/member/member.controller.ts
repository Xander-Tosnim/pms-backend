import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { JwtGuard } from 'src/auth/jwt.guard';
import { MemberService } from './member.service';
import { AddMemberDto } from './dto/addMember.dto';
import { GetMemberByEmailDto } from './dto/getMemberByEmail.dto';

@UseGuards(JwtGuard)
@Controller('member')
export class MemberController {
    constructor(private memberService: MemberService) { }

    @Post(':propertyId')
    addMember(
        @Param('propertyId') propertyId: string,
        @Body() dto: AddMemberDto,
        @Req() req: { user: { id: string } }
    ) {
        return this.memberService.addMember(dto, req.user.id, propertyId);
    }

    @Get(':propertyId')
    getAllMembersOfProperty(@Param('propertyId') propertyId: string) {
        return this.memberService.getAllMembersOfProperty(propertyId);
    }

    @Post()
    getMemberByEmail(@Body() dto: GetMemberByEmailDto) {
        return this.memberService.getMemberByEmail(dto)
    }

    @Get()
    getAllMembersByOwner(@Req() req: { user: { id: string } } ) {
        return this.memberService.getAllMembersByOwner(req.user.id);
    }
}
