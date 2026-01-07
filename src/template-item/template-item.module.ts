import { Module } from '@nestjs/common';
import { TemplateItemService } from './template-item.service';
import { TemplateItemController } from './template-item.controller';
import { TemplateItemRepository } from './template-item.repository';
import { PrismaModule } from 'src/prisma/prisma.module';
import { TemplateChecklistModule } from 'src/template-checklist/template-checklist.module';

@Module({
  imports: [
    PrismaModule,
    TemplateChecklistModule,
  ],
  controllers: [TemplateItemController],
  providers: [TemplateItemService, TemplateItemRepository],
})
export class TemplateItemModule {}