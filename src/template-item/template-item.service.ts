import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTemplateItemDto } from './dto/create-template-item.dto';
import { UpdateTemplateItemDto } from './dto/update-template-item.dto';
import { TemplateItemRepository } from './template-item.repository';
import { TemplateChecklistRepository } from 'src/template-checklist/template-checklist.repository';

// (Pegamos o tipo de usuário do service anterior)
interface UserPayload {
  id: string;
  email: string;
  tenantId: string;
  role: string;
}

@Injectable()
export class TemplateItemService {
  constructor(
    private readonly itemRepository: TemplateItemRepository,
    private readonly templateRepository: TemplateChecklistRepository, // Injetado
  ) {}

  /**
   * Helper: Garante que o Template-Pai existe e pertence ao Tenant.
   */
  private async checkParentTemplate(templateId: string, tenantId: string) {
    const parent = await this.templateRepository.findOne(templateId, tenantId);
    if (!parent) {
      throw new NotFoundException(
        'O template (pai) não foi encontrado ou não pertence ao seu tenant.',
      );
    }
  }

  async create(templateId: string, dto: CreateTemplateItemDto, user: UserPayload) {
    await this.checkParentTemplate(templateId, user.tenantId);
    return this.itemRepository.create(user.tenantId, templateId, dto);
  }

  async findAll(templateId: string, user: UserPayload) {
    await this.checkParentTemplate(templateId, user.tenantId);
    return this.itemRepository.findAllByTemplate(user.tenantId, templateId);
  }

  async findOne(itemId: string, user: UserPayload) {
    const item = await this.itemRepository.findOne(itemId, user.tenantId);
    if (!item) {
      throw new NotFoundException(`Item com ID "${itemId}" não encontrado.`);
    }
    return item;
  }

  async update(
    itemId: string,
    dto: UpdateTemplateItemDto,
    user: UserPayload,
  ) {
    await this.findOne(itemId, user); // Garante que o item existe e pertence ao tenant
    return this.itemRepository.update(itemId, user.tenantId, dto);
  }

  async remove(itemId: string, user: UserPayload) {
    await this.findOne(itemId, user); // Garante que o item existe
    return this.itemRepository.remove(itemId, user.tenantId);
  }
}