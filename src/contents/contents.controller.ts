import { Controller, Get, Post, Body, Patch, Param, UseGuards } from '@nestjs/common';
import { ContentsService } from './contents.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@Controller('contents')
export class ContentsController {
    constructor(private readonly contentsService: ContentsService) { }

    @Get()
    findAll() {
        return this.contentsService.findAll();
    }

    @Get(':key')
    findOne(@Param('key') key: string) {
        return this.contentsService.findOne(key);
    }

    @Patch(':key')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN)
    update(@Param('key') key: string, @Body() body: any) {
        return this.contentsService.update(key, body.data);
    }
}
