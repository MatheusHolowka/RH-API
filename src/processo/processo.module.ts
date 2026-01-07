import { Module } from '@nestjs/common';
import { ProcessoService } from './processo.service';
import { ProcessoController } from './processo.controller';
import { ProcessoRepository } from './processo.repository';
import { PrismaModule } from 'src/prisma/prisma.module';
import { TemplateChecklistModule } from 'src/template-checklist/template-checklist.module';

@Module({
  imports: [
    PrismaModule,
    TemplateChecklistModule, // Importa o módulo que exporta o TemplateChecklistRepository
  ],
  controllers: [ProcessoController],
  providers: [ProcessoService, ProcessoRepository],
})
export class ProcessoModule {}