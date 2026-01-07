import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTemplateChecklistDto } from './dto/create-template-checklist.dto';
import { UpdateTemplateChecklistDto } from './dto/update-template-checklist.dto';

@Injectable()
export class TemplateChecklistRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(tenantId: string, dto: CreateTemplateChecklistDto) {
    try {
      return await this.prisma.templateChecklist.create({
        data: {
          titulo: dto.titulo,
          descricao: dto.descricao,
          tenantId: tenantId, // Amarra o template ao tenant
        },
      });
    } catch (error) {
      // (Aqui você pode adicionar tratamento de erro, se necessário)
      throw new InternalServerErrorException(error.message);
    }
  }

  async findAll(tenantId: string) {
    return this.prisma.templateChecklist.findMany({
      where: {
        tenantId: tenantId, // Filtra pelo tenant
      },
    });
  }

  async findOne(id: string, tenantId: string) {
    // Busca por ID E TenantId para segurança
    return this.prisma.templateChecklist.findFirst({
      where: {
        id: id,
        tenantId: tenantId,
      },
    });
  }

  async update(id: string, tenantId: string, dto: UpdateTemplateChecklistDto) {
    // 'updateMany' é mais seguro para garantir que só atualizamos
    // o registro se o tenantId bater.
    await this.prisma.templateChecklist.updateMany({
      where: {
        id: id,
        tenantId: tenantId,
      },
      data: {
        titulo: dto.titulo,
        descricao: dto.descricao,
      },
    });
    // Retorna o objeto atualizado
    return this.findOne(id, tenantId);
  }

  async remove(id: string, tenantId: string) {
    // 'deleteMany' garante a segurança do tenant
    return this.prisma.templateChecklist.deleteMany({
      where: {
        id: id,
        tenantId: tenantId,
      },
    });
  }

  async findOneWithItems(id: string, tenantId: string) {
    // Busca o template E inclui os itens (tarefas)
    return this.prisma.templateChecklist.findFirst({
      where: {
        id: id,
        tenantId: tenantId,
      },
      include: {
        itens: {
          orderBy: {
            ordem: 'asc', // Já traz os itens na ordem correta
          },
        },
      },
    });
  }
}