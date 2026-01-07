import { IsEmail, IsNotEmpty, IsString, MinLength, IsUUID, IsOptional, IsEnum } from 'class-validator';
import { Role } from '@prisma/client'; // Importe o Enum

export class CreateUsuarioDto {
  @IsEmail({}, { message: 'O e-mail informado não é válido.' })
  @IsNotEmpty({ message: 'O e-mail não pode estar vazio.' })
  email: string;

  @IsString()
  @MinLength(6, { message: 'A senha deve ter no mínimo 6 caracteres.' })
  @IsNotEmpty({ message: 'A senha não pode estar vazia.' })
  senha: string;

  @IsString()
  @IsNotEmpty({ message: 'O nome não pode estar vazio.' })
  nome: string;

  // --- MUDANÇAS AQUI ---
  
  @IsOptional() // Torne opcional na validação de entrada (será preenchido depois)
  @IsUUID(4, { message: 'O ID do tenant deve ser um UUID válido.' })
  tenantId?: string;

  @IsOptional()
  @IsEnum(Role, { message: 'Permissão inválida.' })
  role?: Role;
}