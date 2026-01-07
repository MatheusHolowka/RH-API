import { Injectable, UnauthorizedException } from '@nestjs/common';
// import { PrismaService } from 'src/prisma/prisma.service'; // 1. REMOVA
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { UsuarioRepository } from 'src/usuario/usuario.repository'; // 2. IMPORTE

@Injectable()
export class AuthService {
  constructor(
    // private readonly prisma: PrismaService, // 3. REMOVA
    private readonly usuarioRepository: UsuarioRepository, // 4. INJETE
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    // 5. Use o repositório
    const usuario = await this.usuarioRepository.findByEmail(loginDto.email);

    if (!usuario) {
      throw new UnauthorizedException('E-mail ou senha inválidos.');
    }
    // ... (o resto do código é igual)
    const senhaValida = await bcrypt.compare(loginDto.senha, usuario.senhaHash);
    // ...
    if (!senhaValida) {
      throw new UnauthorizedException('E-mail ou senha inválidos.');
    }
    // ...
    const payload = {
      sub: usuario.id,
      email: usuario.email,
      tenantId: usuario.tenantId,
      role: usuario.role,
    };
    // ...
    return {
      access_token: this.jwtService.sign(payload),
      usuario: {
        id: usuario.id,
        email: usuario.email,
        nome: usuario.nome,
        role: usuario.role,
      },
    };
  }
}