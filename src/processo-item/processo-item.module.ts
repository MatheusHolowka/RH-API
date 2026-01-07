import { Module } from '@nestjs/common';
import { ProcessoItemService } from './processo-item.service';
import { ProcessoItemController } from './processo-item.controller';
import { ProcessoItemRepository } from './processo-item.repository';
import { PrismaModule } from 'src/prisma/prisma.module';
import { UsuarioModule } from 'src/usuario/usuario.module';

@Module({
  imports: [
    PrismaModule,
    UsuarioModule, // Para injetar o UsuarioRepository
  ],
  controllers: [ProcessoItemController],
  providers: [ProcessoItemService, ProcessoItemRepository],
})
export class ProcessoItemModule {}