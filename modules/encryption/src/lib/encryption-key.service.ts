import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export const ENCRYPTION_KEY = 'ENCRYPTION_KEY';
export const ENCRYPTION_KEY_URL = 'ENCRYPTION_KEY_URL';

@Injectable()
export class EncryptionKeyService {
  constructor(protected readonly config: ConfigService) {}

  get key() {
    return Buffer.from(this.config.getOrThrow<string>(ENCRYPTION_KEY));
  }
}
