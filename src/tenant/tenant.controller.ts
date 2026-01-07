import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { TenantService } from './tenant.service';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { UpdateTenantDto } from './dto/update-tenant.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('tenant')
// 1. REMOVI O @UseGuards DAQUI (para não bloquear tudo)
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  // 2. ESTE FICA PÚBLICO (Sem @UseGuards)
  // Necessário para o "Sign Up" funcionar
  @Post()
  create(@Body() createTenantDto: CreateTenantDto) {
    return this.tenantService.create(createTenantDto);
  }

  // 3. PROTEGEMOS OS OUTROS MÉTODOS INDIVIDUALMENTE
  
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN_TENANT) // Só admin vê a lista? Ou todos? (Ajuste conforme regra)
  @Get()
  findAll() {
    return this.tenantService.findAll();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tenantService.findOne(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN_TENANT)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTenantDto: UpdateTenantDto) {
    return this.tenantService.update(id, updateTenantDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN_TENANT)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tenantService.remove(id);
  }
}