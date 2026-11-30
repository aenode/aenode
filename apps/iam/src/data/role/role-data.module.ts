import { Prisma } from '@aenode/iam-db/client';
import { PrismaClientModule } from '@aenode/prisma';
import { Module } from '@nestjs/common';
import { RoleService } from './role.service.js';

@Module({
  imports: [PrismaClientModule.forFeature([Prisma.ModelName.Role])],
  providers: [RoleService],
  exports: [RoleService],
})
export class RoleDataModule {}
