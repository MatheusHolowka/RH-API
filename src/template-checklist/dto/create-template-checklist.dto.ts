import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class CreateTemplateChecklistDto {
  @IsString()
  @IsNotEmpty({ message: 'O título não pode estar vazio.' })
  titulo: string;

  @IsString()
  @IsOptional()
  descricao?: string;
}