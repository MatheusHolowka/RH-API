import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProcessoDto } from './dto/create-processo.dto';
import { UpdateProcessoStatusDto } from './dto/update-processo-status.dto';
import { ProcessoRepository } from './processo.repository';
import { TemplateChecklistRepository } from 'src/template-checklist/template-checklist.repository';

interface UserPayload {
  id: string;
  email: string;
  tenantId: string;
  role: string;
}

@Injectable()
export class ProcessoService {
  constructor(
    private readonly processoRepository: ProcessoRepository,
    private readonly templateRepository: TemplateChecklistRepository,
  ) {}

  async create(dto: CreateProcessoDto, user: UserPayload) {
    // 1. Verifique se o template existe e pertence ao tenant
    const template = await this.templateRepository.findOneWithItems(
      dto.templateId,
      user.tenantId,
    );

    if (!template) {
      throw new NotFoundException(
        'O template base não foi encontrado ou não pertence a este tenant.',
      );
    }
    if (template.itens.length === 0) {
      throw new NotFoundException(
        'O template base não possui itens (tarefas). Adicione itens antes de iniciar um processo.',
      );
    }

    // 2. Chame o repositório para a transação
    return this.processoRepository.createFromTemplate(
      user.tenantId,
      dto.titulo,
      template,
      dto.responsavelId,
    );
  }

  async findAll(user: UserPayload) {
    return this.processoRepository.findAll(user.tenantId);
  }

  async findOne(id: string, user: UserPayload) {
    const processo = await this.processoRepository.findOne(id, user.tenantId);
    if (!processo) {
      throw new NotFoundException(`Processo com ID "${id}" não encontrado.`);
    }
    return processo;
  }

  async updateStatus(
    id: string,
    dto: UpdateProcessoStatusDto,
    user: UserPayload,
  ) {
    await this.findOne(id, user); // Garante que existe
    return this.processoRepository.updateStatus(id, user.tenantId, dto.status);
  }

  async remove(id: string, user: UserPayload) {
    await this.findOne(id, user); // Garante que existe
    return this.processoRepository.remove(id, user.tenantId);
  }
}
