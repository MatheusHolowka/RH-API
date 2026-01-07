import { Module } from '@nestjs/common';
import { TemplateChecklistService } from './template-checklist.service';
import { TemplateChecklistController } from './template-checklist.controller';
import { TemplateChecklistRepository } from './template-checklist.repository';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [TemplateChecklistController],
  providers: [TemplateChecklistService, TemplateChecklistRepository],
  exports: [TemplateChecklistRepository],
})
export class TemplateChecklistModule {}