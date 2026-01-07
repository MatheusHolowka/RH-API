import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { StatusProcessoItem } from '@prisma/client';

@Injectable()
export class ProcessoItemRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findOne(id: string, tenantId: string) {
    return this.prisma.processoItem.findFirst({
      where: {
        id: id,
        tenantId: tenantId,
      },
      // Inclui o responsável para sabermos quem é
      include: {
        responsavel: {
          select: { id: true, nome: true, email: true },
        },
      },
    });
  }

  async assign(id: string, tenantId: string, responsavelId: string) {
    await this.prisma.processoItem.updateMany({
      where: { id: id, tenantId: tenantId },
      data: {
        responsavelId: responsavelId,
      },
    });
    return this.findOne(id, tenantId);
  }

  async complete(id: string, tenantId: string, concluidoPorId: string) {
    await this.prisma.processoItem.updateMany({
      where: { id: id, tenantId: tenantId },
      data: {
        status: StatusProcessoItem.CONCLUIDO,
        concluidoPorId: concluidoPorId,
        dataConclusao: new Date(),
      },
    });
    return this.findOne(id, tenantId);
  }

  async uncomplete(id: string, tenantId: string) {
    await this.prisma.processoItem.updateMany({
      where: { id: id, tenantId: tenantId },
      data: {
        status: StatusProcessoItem.PENDENTE,
        concluidoPorId: null,
        dataConclusao: null,
      },
    });
    return this.findOne(id, tenantId);
  }
  async findMyPending(userId: string, tenantId: string) {
    return this.prisma.processoItem.findMany({
      where: {
        tenantId: tenantId,
        responsavelId: userId,
        status: 'PENDENTE', // Só queremos o que falta fazer
      },
      include: {
        processo: { select: { titulo: true } }, // Traz o nome do processo pai
      },
      orderBy: { id: 'asc' }, // Ou por data
    });
  }

  // (Não precisamos de findAll, create ou delete aqui)
}