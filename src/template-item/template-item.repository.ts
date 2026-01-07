import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTemplateItemDto } from './dto/create-template-item.dto';
import { UpdateTemplateItemDto } from './dto/update-template-item.dto';

@Injectable()
export class TemplateItemRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(tenantId: string, templateId: string, dto: CreateTemplateItemDto) {
    try {
      return await this.prisma.templateItem.create({
        data: {
          ...dto,
          tenantId: tenantId,
          templateId: templateId,
        },
      });
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async findAllByTemplate(tenantId: string, templateId: string) {
    return this.prisma.templateItem.findMany({
      where: {
        tenantId: tenantId,
        templateId: templateId,
      },
      orderBy: {
        ordem: 'asc', // Retorna as tarefas em ordem
      },
    });
  }

  async findOne(id: string, tenantId: string) {
    // Busca o item, garantindo que ele pertença ao tenant
    return this.prisma.templateItem.findFirst({
      where: {
        id: id,
        tenantId: tenantId,
      },
    });
  }

  async update(id: string, tenantId: string, dto: UpdateTemplateItemDto) {
    await this.prisma.templateItem.updateMany({
      where: {
        id: id,
        tenantId: tenantId,
      },
      data: { ...dto },
    });
    return this.findOne(id, tenantId);
  }

  async remove(id: string, tenantId: string) {
    return this.prisma.templateItem.deleteMany({
      where: {
        id: id,
        tenantId: tenantId,
      },
    });
  }
}