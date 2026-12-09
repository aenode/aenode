import { Prisma } from '@aenode/iam-db/client';
import { PrismaClientModule } from '@aenode/prisma';
import { Module } from '@nestjs/common';
import { UserService } from './user.service.js';

@Module({
  imports: [PrismaClientModule.forFeature([Prisma.ModelName.User])],
  providers: [UserService],
  exports: [UserService, PrismaClientModule],
})
export class UserDataModule {}
