import { EncryptionModule } from '@aenode/encryption';
import { Prisma } from '@aenode/iam-db/client';
import { PrismaClientModule } from '@aenode/prisma';
import { Module } from '@nestjs/common';
import { OtpService } from './otp.service.js';

@Module({
  imports: [
    EncryptionModule,
    PrismaClientModule.forFeature([Prisma.ModelName.Otp]),
  ],
  providers: [OtpService],
  exports: [OtpService],
})
export class OtpDataModule {}
