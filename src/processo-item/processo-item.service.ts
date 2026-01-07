import {
  Injectable,
  NotFoundException,
  ForbiddenException, 
} from '@nestjs/common';
import { AssignProcessoItemDto } from './dto/assign-processo-item.dto';
import { ProcessoItemRepository } from './processo-item.repository';
import { UsuarioRepository } from 'src/usuario/usuario.repository';
import { Role } from '@prisma/client';

interface UserPayload {
  id: string;
  email: string;
  tenantId: string;
  role: Role; 
}

@Injectable()
export class ProcessoItemService {
  constructor(
    private readonly itemRepository: ProcessoItemRepository,
    private readonly usuarioRepository: UsuarioRepository,
  ) {}

  private async findItemOrFail(itemId: string, tenantId: string) {
    const item = await this.itemRepository.findOne(itemId, tenantId);
    if (!item) {
      throw new NotFoundException(`Tarefa com ID "${itemId}" não encontrada.`);
    }
    return item;
  }

  async findOne(itemId: string, user: UserPayload) {
    return this.findItemOrFail(itemId, user.tenantId);
  }

  async assign(itemId: string, dto: AssignProcessoItemDto, user: UserPayload) {
    await this.findItemOrFail(itemId, user.tenantId);

    const responsavel = await this.usuarioRepository.findOne(dto.responsavelId);
    if (!responsavel || responsavel.tenantId !== user.tenantId) {
      throw new NotFoundException(
        `Usuário (responsável) com ID "${dto.responsavelId}" não encontrado neste tenant.`,
      );
    }

    return this.itemRepository.assign(itemId, user.tenantId, dto.responsavelId);
  }

  async complete(itemId: string, user: UserPayload) {
    const item = await this.findItemOrFail(itemId, user.tenantId);

    if (user.role === Role.MEMBRO && item.responsavelId !== user.id) {
      throw new ForbiddenException(
        'Você só pode completar tarefas que estão atribuídas a você.',
      );
    }

    return this.itemRepository.complete(itemId, user.tenantId, user.id);
  }

  async uncomplete(itemId: string, user: UserPayload) {
    const item = await this.findItemOrFail(itemId, user.tenantId);

    if (user.role === Role.MEMBRO && item.responsavelId !== user.id) {
      throw new ForbiddenException(
        'Você só pode reabrir tarefas que estão atribuídas a você.',
      );
    }

    return this.itemRepository.uncomplete(itemId, user.tenantId);
  }
  async findMyItems(user: UserPayload) {
    return this.itemRepository.findMyPending(user.id, user.tenantId);
  }
}