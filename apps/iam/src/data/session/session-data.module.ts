import { Prisma } from '@aenode/iam-db/client';
import { PrismaClientModule } from '@aenode/prisma';
import { Module } from '@nestjs/common';
import { SessionService } from './session.service.js';

@Module({
  imports: [PrismaClientModule.forFeature([Prisma.ModelName.Session])],
  providers: [SessionService],
  exports: [SessionService, PrismaClientModule],
})
export class SessionDataModule {}
