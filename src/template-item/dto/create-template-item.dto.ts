import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsInt,
  Min,
} from 'class-validator';

export class CreateTemplateItemDto {
  @IsString()
  @IsNotEmpty({ message: 'O título da tarefa não pode estar vazio.' })
  tituloTarefa: string;

  @IsString()
  @IsOptional()
  descricao?: string;

  @IsInt({ message: 'A ordem deve ser um número inteiro.' })
  @Min(0, { message: 'A ordem deve ser 0 or maior.' })
  ordem: number;
}