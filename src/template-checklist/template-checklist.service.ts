import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTemplateChecklistDto } from './dto/create-template-checklist.dto';
import { UpdateTemplateChecklistDto } from './dto/update-template-checklist.dto';
import { TemplateChecklistRepository } from './template-checklist.repository';

// Interface para o payload do usuário que vem no Request
interface UserPayload {
  id: string;
  email: string;
  tenantId: string;
  role: string;
}

@Injectable()
export class TemplateChecklistService {
  constructor(private readonly repository: TemplateChecklistRepository) {}

  // O serviço recebe o DTO e o usuário
  create(dto: CreateTemplateChecklistDto, user: UserPayload) {
    return this.repository.create(user.tenantId, dto);
  }

  findAll(user: UserPayload) {
    return this.repository.findAll(user.tenantId);
  }

  async findOne(id: string, user: UserPayload) {
    const template = await this.repository.findOne(id, user.tenantId);
    if (!template) {
      throw new NotFoundException(`Template com ID "${id}" não encontrado.`);
    }
    return template;
  }

  async update(id: string, dto: UpdateTemplateChecklistDto, user: UserPayload) {
    // Garante que existe antes de tentar atualizar
    await this.findOne(id, user);
    return this.repository.update(id, user.tenantId, dto);
  }

  async remove(id: string, user: UserPayload) {
    await this.findOne(id, user);
    return this.repository.remove(id, user.tenantId);
  }
}