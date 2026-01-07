import { IsNotEmpty, IsUUID } from 'class-validator';

export class AssignProcessoItemDto {
  @IsUUID(4, { message: 'O ID do usuário (responsavelId) deve ser um UUID.' })
  @IsNotEmpty({ message: 'O responsavelId é obrigatório.' })
  responsavelId: string; // O ID do usuário que será o responsável
}