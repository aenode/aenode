import { Prisma } from '@aenode/iam-db/client';
import { PrismaClientModule } from '@aenode/prisma';
import { Module } from '@nestjs/common';
import { UserPermissionService } from './user-permission.service.js';

@Module({
  imports: [PrismaClientModule.forFeature([Prisma.ModelName.UserPermission])],
  providers: [UserPermissionService],
  exports: [UserPermissionService],
})
export class UserPermissionDataModule {}
