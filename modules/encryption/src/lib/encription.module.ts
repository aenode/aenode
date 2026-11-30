import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EncryptionKeyService } from './encryption-key.service.js';
import { EncryptionService } from './encryption.service.js';

@Module({
  imports: [ConfigModule],
  providers: [EncryptionKeyService, EncryptionService],
  exports: [EncryptionService, EncryptionKeyService],
})
export class EncryptionModule {}
