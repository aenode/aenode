import { Prisma } from '@aenode/iam-db/client';
import { PrismaClientModule } from '@aenode/prisma';
import { Module } from '@nestjs/common';
import { PermissionService } from './permission.service.js';

@Module({
  imports: [PrismaClientModule.forFeature([Prisma.ModelName.Permission])],
  providers: [PermissionService],
  exports: [PermissionService],
})
export class PermissionDataModule {}
