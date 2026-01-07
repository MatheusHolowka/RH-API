import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class TenantRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(createTenantDto: CreateTenantDto) {
    try {
      return await this.prisma.tenant.create({
        data: {
          nomeEmpresa: createTenantDto.nomeEmpresa,
          subdominio: createTenantDto.subdominio,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        if (
          error.meta?.target &&
          Array.isArray(error.meta.target) &&
          error.meta.target.includes('subdominio')
        ) {
          throw new ConflictException('Este subdomínio já está em uso.');
        }
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.tenant.findMany();
  }

  async findOne(id: string) {
    return this.prisma.tenant.findUnique({ where: { id } });
  }

  // (Aqui você adicionaria 'update' e 'remove' no futuro)
}