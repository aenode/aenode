import { decrypt, encrypt } from '@aenode/encrypt';
import { Injectable } from '@nestjs/common';
import { EncryptionKeyService } from './encryption-key.service.js';

@Injectable()
export class EncryptionService {
  constructor(protected readonly keyFactory: EncryptionKeyService) {}

  encode(data: string) {
    return encrypt(data, this.keyFactory.key);
  }

  decode(payload: string) {
    return decrypt(payload, this.keyFactory.key);
  }
}
