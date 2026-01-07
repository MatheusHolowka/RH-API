import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  ForbiddenException,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ProcessoService } from './processo.service';
import { CreateProcessoDto } from './dto/create-processo.dto';
import { UpdateProcessoStatusDto } from './dto/update-processo-status.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('processo')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProcessoController {
  constructor(private readonly processoService: ProcessoService) {}

  private getUser(req: any) {
    if (!req.user) {
      throw new ForbiddenException('Autenticação inválida.');
    }
    return req.user;
  }

  @Post()
  @Roles(Role.ADMIN_TENANT)
  create(@Body() dto: CreateProcessoDto, @Req() req) {
    return this.processoService.create(dto, this.getUser(req));
  }

  @Get()
  @Roles(Role.ADMIN_TENANT, Role.MEMBRO)
  findAll(@Req() req) {
    return this.processoService.findAll(this.getUser(req));
  }

  @Get(':id')
  @Roles(Role.ADMIN_TENANT, Role.MEMBRO)
  findOne(@Param('id', ParseUUIDPipe) id: string, @Req() req) {
    return this.processoService.findOne(id, this.getUser(req));
  }

  @Patch(':id')
  @Roles(Role.ADMIN_TENANT, Role.MEMBRO)
  updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateProcessoStatusDto,
    @Req() req,
  ) {
    return this.processoService.updateStatus(id, dto, this.getUser(req));
  }

  @Delete(':id')
  @Roles(Role.ADMIN_TENANT)
  remove(@Param('id', ParseUUIDPipe) id: string, @Req() req) {
    return this.processoService.remove(id, this.getUser(req));
  }
}
