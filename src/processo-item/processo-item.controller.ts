import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ForbiddenException,
  Req,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ProcessoItemService } from './processo-item.service';
import { AssignProcessoItemDto } from './dto/assign-processo-item.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('processo-item')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProcessoItemController {
  constructor(private readonly processoItemService: ProcessoItemService) {}

  private getUser(req: any) {
    if (!req.user) {
      throw new ForbiddenException('Autenticação inválida.');
    }
    return req.user;
  }

  // --- ROTA FIXA VEM PRIMEIRO ---
  @Get('meus-itens')
  @Roles(Role.ADMIN_TENANT, Role.MEMBRO)
  findMyItems(@Req() req) {
    return this.processoItemService.findMyItems(this.getUser(req));
  }

  // --- ROTA DINÂMICA VEM DEPOIS ---
  @Get(':itemId')
  @Roles(Role.ADMIN_TENANT, Role.MEMBRO)
  findOne(@Param('itemId', ParseUUIDPipe) itemId: string, @Req() req) {
    return this.processoItemService.findOne(itemId, this.getUser(req));
  }

  @Patch(':itemId/assign')
  @Roles(Role.ADMIN_TENANT)
  assign(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() dto: AssignProcessoItemDto,
    @Req() req,
  ) {
    return this.processoItemService.assign(itemId, dto, this.getUser(req));
  }

  @Patch(':itemId/complete')
  @Roles(Role.ADMIN_TENANT, Role.MEMBRO)
  @HttpCode(HttpStatus.OK)
  complete(@Param('itemId', ParseUUIDPipe) itemId: string, @Req() req) {
    return this.processoItemService.complete(itemId, this.getUser(req));
  }

  @Patch(':itemId/uncomplete')
  @Roles(Role.ADMIN_TENANT, Role.MEMBRO)
  @HttpCode(HttpStatus.OK)
  uncomplete(@Param('itemId', ParseUUIDPipe) itemId: string, @Req() req) {
    return this.processoItemService.uncomplete(itemId, this.getUser(req));
  }
}
