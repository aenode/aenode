import { Prisma } from '@aenode/iam-db/client';
import { PrismaClientModule } from '@aenode/prisma';
import { Module } from '@nestjs/common';
import { UserRoleService } from './user-role.service.js';

@Module({
  imports: [PrismaClientModule.forFeature([Prisma.ModelName.UserRole])],
  providers: [UserRoleService],
  exports: [UserRoleService],
})
export class UserRoleDataModule {}
