import { IsNotEmpty, IsString, IsUUID, IsOptional } from 'class-validator';

export class CreateProcessoDto {
  @IsString()
  @IsNotEmpty({ message: 'O título do processo não pode estar vazio.' })
  titulo: string; // Ex: "Onboarding - João Silva"

  @IsUUID(4, { message: 'O ID do template deve ser um UUID válido.' })
  @IsNotEmpty({ message: 'O ID do template é obrigatório.' })
  z;
  templateId: string; // O ID do template que queremos clonar

  // NOVO CAMPO: Opcional. Se enviado, atribui todas as tarefas a este usuário.
  @IsOptional()
  @IsUUID()
  responsavelId?: string;
}
