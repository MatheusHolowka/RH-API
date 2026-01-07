import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req, // Para pegar o Request
  ParseUUIDPipe, // Para validar o ID na URL
  ForbiddenException,
} from '@nestjs/common';
import { TemplateChecklistService } from './template-checklist.service';
import { CreateTemplateChecklistDto } from './dto/create-template-checklist.dto';
import { UpdateTemplateChecklistDto } from './dto/update-template-checklist.dto';

// --- Imports de Segurança ---
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

// Protege o controlador inteiro
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN_TENANT) // SÓ ADMINS podem gerenciar templates
@Controller('template-checklist')
export class TemplateChecklistController {
  constructor(
    private readonly templateChecklistService: TemplateChecklistService,
  ) {}

  // Função helper para pegar o usuário do request
  private getUser(req: any) {
    if (!req.user) {
      throw new ForbiddenException('Autenticação inválida.');
    }
    return req.user;
  }

  @Post()
  create(@Body() dto: CreateTemplateChecklistDto, @Req() req) {
    return this.templateChecklistService.create(dto, this.getUser(req));
  }

  @Get()
  findAll(@Req() req) {
    return this.templateChecklistService.findAll(this.getUser(req));
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string, @Req() req) {
    return this.templateChecklistService.findOne(id, this.getUser(req));
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateTemplateChecklistDto,
    @Req() req,
  ) {
    return this.templateChecklistService.update(id, dto, this.getUser(req));
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string, @Req() req) {
    return this.templateChecklistService.remove(id, this.getUser(req));
  }
}