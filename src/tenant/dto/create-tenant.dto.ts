import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsAlphanumeric,
  Matches,
} from 'class-validator';

export class CreateTenantDto {
  @IsString({ message: 'O nome da empresa deve ser um texto.' })
  @IsNotEmpty({ message: 'O nome da empresa não pode estar vazio.' })
  nomeEmpresa: string;

  @IsOptional()
  @IsString()
  // 2. Substitua o @IsAlphanumeric por este @Matches
  @Matches(/^[a-zA-Z0-9]+$/, {
    message: 'O subdomínio só pode conter letras e números.',
  })
  subdominio?: string;
}