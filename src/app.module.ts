import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { TenantModule } from './tenant/tenant.module';
import { UsuarioModule } from './usuario/usuario.module';
import { AuthModule } from './auth/auth.module';
import { TemplateChecklistModule } from './template-checklist/template-checklist.module';
import { TemplateItemModule } from './template-item/template-item.module';
import { ProcessoModule } from './processo/processo.module';
import { ProcessoItemModule } from './processo-item/processo-item.module';

@Module({
  imports: [PrismaModule, TenantModule, UsuarioModule, AuthModule, TemplateChecklistModule, TemplateItemModule, ProcessoModule, ProcessoItemModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
