import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuarioRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUsuarioDto: CreateUsuarioDto) {
    // --- CORREÇÃO 1: Validação do Tenant ID ---
    // O TypeScript precisa ter certeza que tenantId existe antes de passar para o Prisma.
    if (!createUsuarioDto.tenantId) {
      throw new InternalServerErrorException(
        'Erro crítico: Tentativa de criar usuário sem vínculo com Tenant (tenantId ausente).',
      );
    }

    // 1. Lógica de Hash
    const salt = await bcrypt.genSalt();
    const senhaHash = await bcrypt.hash(createUsuarioDto.senha, salt);

    try {
      // 2. Lógica de acesso ao banco
      const usuario = await this.prisma.usuario.create({
        data: {
          email: createUsuarioDto.email,
          nome: createUsuarioDto.nome,
          senhaHash: senhaHash,
          // O TypeScript agora sabe que tenantId é string aqui
          tenantId: createUsuarioDto.tenantId,
          // --- CORREÇÃO 2: Usa o role enviado ou define padrão ---
          role: createUsuarioDto.role || 'MEMBRO',
        },
        // 3. Seleção de dados (sem senha)
        select: {
          id: true,
          email: true,
          nome: true,
          role: true,
          tenantId: true,
          createdAt: true,
        },
      });
      return usuario;
    } catch (error) {
      // 4. Tratamento de erros de BANCO
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        // Erro de campo único (ex: e-mail)
        if (error.code === 'P2002') {
          if (
            error.meta?.target &&
            Array.isArray(error.meta.target) &&
            error.meta.target.includes('email')
          ) {
            throw new ConflictException('Este e-mail já está em uso.');
          }
        }
        // Erro de Foreign Key (ex: tenantId não existe)
        if (error.code === 'P2003') {
          throw new NotFoundException(
            'A empresa (tenant) informada não existe.',
          );
        }
      }
      throw new InternalServerErrorException(error.message);
    }
  }

  async findAll(tenantId: string) {
    return this.prisma.usuario.findMany({
      where: { 
        tenantId: tenantId // <--- O FILTRO MÁGICO ESTÁ AQUI
      },
      select: {
        id: true,
        email: true,
        nome: true,
        role: true,
        tenantId: true,
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.usuario.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        nome: true,
        role: true,
        tenantId: true,
      },
    });
  }

  /**
   * Método essencial para o AuthService.
   * Note que este é o ÚNICO que retorna o 'senhaHash'.
   */
  async findByEmail(email: string) {
    return this.prisma.usuario.findUnique({
      where: { email },
    });
  }

  async remove(id: string) {
    return this.prisma.usuario.delete({ where: { id } });
  }
}