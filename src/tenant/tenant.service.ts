import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { UpdateTenantDto } from './dto/update-tenant.dto';
// O PrismaService não é mais importado aqui
import { TenantRepository } from './tenant.repository'; // 1. Importe o Repositório

@Injectable()
export class TenantService {
  // 2. Injete o Repositório, não mais o Prisma
  constructor(private readonly tenantRepository: TenantRepository) {}

  async create(createTenantDto: CreateTenantDto) {
    // 3. Apenas delegue. O tratamento de erro P2002 já está no repo.
    return this.tenantRepository.create(createTenantDto);
  }

  findAll() {
    return this.tenantRepository.findAll();
  }

  async findOne(id: string) {
    // 4. Exemplo de lógica de negócio no serviço:
    // O repositório busca o dado...
    const tenant = await this.tenantRepository.findOne(id);
    
    // ...e o serviço decide o que fazer se ele não existir.
    if (!tenant) {
      throw new NotFoundException(`Tenant com ID "${id}" não encontrado.`);
    }
    return tenant;
  }

  update(id: string, updateTenantDto: UpdateTenantDto) {
    // (A lógica de update viria aqui, chamando o repo)
    return `This action updates a #${id} tenant`;
  }

  remove(id: string) {
    // (A lógica de remoção viria aqui, chamando o repo)
    return `This action removes a #${id} tenant`;
  }
}