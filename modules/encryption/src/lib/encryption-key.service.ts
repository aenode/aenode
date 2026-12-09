import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomBytes } from 'node:crypto';

export const ENCRYPTION_KEY = 'ENCRYPTION_KEY';
export const ENCRYPTION_KEY_URL = 'ENCRYPTION_KEY_URL';

@Injectable()
export class EncryptionKeyService {
  constructor(protected readonly config: ConfigService) {}

  get key() {
    return randomBytes(32);
  }
}
