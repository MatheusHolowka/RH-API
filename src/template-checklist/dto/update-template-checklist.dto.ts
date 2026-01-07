import { PartialType } from '@nestjs/mapped-types';
import { CreateTemplateChecklistDto } from './create-template-checklist.dto';
import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

// Vamos redefinir para garantir que os validadores sejam aplicados
export class UpdateTemplateChecklistDto {
  @IsString()
  @IsNotEmpty({ message: 'O título não pode estar vazio.' })
  @IsOptional()
  titulo?: string;

  @IsString()
  @IsOptional()
  descricao?: string;
}