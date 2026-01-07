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
import { TemplateItemService } from './template-item.service';
import { CreateTemplateItemDto } from './dto/create-template-item.dto';
import { UpdateTemplateItemDto } from './dto/update-template-item.dto';

// --- Imports de Segurança ---
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

// Rota aninhada!
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN_TENANT)
@Controller('template-checklist/:templateId/item') // Rota: /template-checklist/UUID_DO_PAI/item
export class TemplateItemController {
  constructor(private readonly templateItemService: TemplateItemService) {}

  private getUser(req: any) {
    if (!req.user) {
      throw new ForbiddenException('Autenticação inválida.');
    }
    return req.user;
  }

  @Post()
  create(
    @Param('templateId', ParseUUIDPipe) templateId: string,
    @Body() dto: CreateTemplateItemDto,
    @Req() req,
  ) {
    return this.templateItemService.create(templateId, dto, this.getUser(req));
  }

  @Get()
  findAll(
    @Param('templateId', ParseUUIDPipe) templateId: string,
    @Req() req,
  ) {
    return this.templateItemService.findAll(templateId, this.getUser(req));
  }

  // Nota: A rota "find one" não precisa do templateId, apenas do itemId
  @Get(':itemId')
  findOne(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Req() req,
  ) {
    // (O templateId na URL é ignorado aqui, mas a segurança é garantida no serviço)
    return this.templateItemService.findOne(itemId, this.getUser(req));
  }

  @Patch(':itemId')
  update(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() dto: UpdateTemplateItemDto,
    @Req() req,
  ) {
    return this.templateItemService.update(itemId, dto, this.getUser(req));
  }

  @Delete(':itemId')
  remove(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Req() req,
  ) {
    return this.templateItemService.remove(itemId, this.getUser(req));
  }
}