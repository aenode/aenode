import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EncryptionKeyService } from './encryption-key.service.js';
import { EncryptionService } from './encryption.service.js';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [EncryptionService, EncryptionKeyService],
  exports: [EncryptionService, EncryptionKeyService],
})
export class EncryptionModule {}
