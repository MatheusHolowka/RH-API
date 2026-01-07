import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { StatusProcesso, Prisma } from '@prisma/client';

// Tipo complexo que o Prisma gera
type TemplateWithItems = Prisma.TemplateChecklistGetPayload<{
  include: { itens: true };
}>;

@Injectable()
export class ProcessoRepository {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Esta é a operação de Transação.
   * Ela cria o Processo (header) e todos os ProcessoItem (clonados)
   * de uma só vez.
   */
  async createFromTemplate(
    tenantId: string,
    titulo: string,
    template: TemplateWithItems,
    responsavelId?: string, // <-- NOVO PARÂMETRO OPCIONAL
  ) {
    try {
      // $transaction garante que tudo abaixo rode, ou tudo falhe
      return await this.prisma.$transaction(async (tx) => {
        // 1. Crie o Processo (cabeçalho)
        const processo = await tx.processo.create({
          data: {
            titulo: titulo,
            tenantId: tenantId,
            templateId: template.id,
            // Se tiver um responsável, o processo já nasce "Em Andamento"
            status: responsavelId
              ? StatusProcesso.EM_ANDAMENTO
              : StatusProcesso.PENDENTE,
          },
        });

        // 2. Prepare os Itens (clonando do template)
        const itensData = template.itens.map((item) => ({
          tituloTarefa: item.tituloTarefa,
          descricao: item.descricao,
          tenantId: tenantId,
          processoId: processo.id, // Amarra ao processo que acabamos de criar
          responsavelId: responsavelId || null, // <-- ATRIBUI A TAREFA SE HOUVER ID
          // status fica com o default (PENDENTE)
        }));

        // 3. Salve todos os Itens de uma vez
        await tx.processoItem.createMany({
          data: itensData,
        });

        // 4. Retorne o Processo criado
        return processo;
      });
    } catch (error) {
      throw new InternalServerErrorException(
        `Erro ao criar processo: ${error.message}`,
      );
    }
  }

  // --- Métodos CRUD Padrão ---

  async findAll(tenantId: string) {
    return this.prisma.processo.findMany({
      where: { tenantId: tenantId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, tenantId: string) {
    // Retorna o processo e seus itens
    return this.prisma.processo.findFirst({
      where: { id: id, tenantId: tenantId },
      include: {
        itens: {
          orderBy: { tituloTarefa: 'asc' }, // (Ou pela ordem que definimos)
          include: {
            responsavel: { select: { nome: true } }, // Útil para ver quem é o dono no front
          },
        },
      },
    });
  }

  async updateStatus(
    id: string,
    tenantId: string,
    status: StatusProcesso,
  ) {
    await this.prisma.processo.updateMany({
      where: { id: id, tenantId: tenantId },
      data: { status: status },
    });
    return this.findOne(id, tenantId);
  }

  async remove(id: string, tenantId: string) {
    // (O 'onDelete: Cascade' no schema vai deletar os Itens)
    return this.prisma.processo.deleteMany({
      where: { id: id, tenantId: tenantId },
    });
  }
}