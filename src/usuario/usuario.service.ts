import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
// Adeus, PrismaService! Adeus, bcrypt!
import { UsuarioRepository } from './usuario.repository';

@Injectable()
export class UsuarioService {
  // 1. Injete o Repositório
  constructor(private readonly usuarioRepository: UsuarioRepository) {}

  async create(createUsuarioDto: CreateUsuarioDto) {
    // 2. A lógica de negócio (ex: setar o role do primeiro usuário)
    // ficaria aqui. Por enquanto, apenas delegamos.
    return this.usuarioRepository.create(createUsuarioDto);
  }

  async findAll(tenantId: string) {
    return this.usuarioRepository.findAll(tenantId);
  }

  async findOne(id: string) {
    // 3. Lógica de negócio: "O que fazer se não achar?"
    const usuario = await this.usuarioRepository.findOne(id);
    if (!usuario) {
      throw new NotFoundException(`Usuário com ID "${id}" não encontrado.`);
    }
    return usuario;
  }

  async findByEmail(email: string) {
    // (O AuthService vai usar este)
    return this.usuarioRepository.findByEmail(email);
  }

  update(id: string, updateUsuarioDto: UpdateUsuarioDto) {
    return `This action updates a #${id} usuario`;
  }

  async remove(id: string) {
    // (Aqui poderíamos checar se o usuário existe primeiro)
    return this.usuarioRepository.remove(id);
  }
}