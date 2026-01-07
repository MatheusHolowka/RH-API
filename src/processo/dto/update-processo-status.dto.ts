import { IsEnum } from 'class-validator';
import { StatusProcesso } from '@prisma/client';

export class UpdateProcessoStatusDto {
  @IsEnum(StatusProcesso, { message: 'Status inválido.' })
  status: StatusProcesso;
}
