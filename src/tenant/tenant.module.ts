import { Module } from '@nestjs/common';
import { TenantService } from './tenant.service';
import { TenantController } from './tenant.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { TenantRepository } from './tenant.repository'; 
@Module({
  imports: [PrismaModule], 
  controllers: [TenantController],
  providers: [
    TenantService,
    TenantRepository,
  ],
})
export class TenantModule {}