import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomBytes, randomUUIDv7 } from 'node:crypto';

@Injectable()
export class AppConfigService {
  constructor(public readonly config: ConfigService) {}

  private get(key: string, defaultValue?: unknown) {
    return this.config.get(key, defaultValue);
  }

  private getOrThrow(key: string) {
    return this.config.getOrThrow(key);
  }

  get DEFAULT_PORT() {
    return 3000;
  }

  get DEFAULT_ALLOWED_ORIGINS() {
    return '*';
  }

  get DEFAULT_DESCRIPTION() {
    return '- [  ] Add app description';
  }

  get DEFAULT_DATABASE_URL() {
    return `postgres://${this.DATABASE_USERNAME}:${this.DATABASE_PASSWORD}@localhost:5432/${this.DATABASE_NAME}?${this.APP_NAME}`;
  }

  get DEFAULT_DATABASE_NAME() {
    return 'aenode';
  }

  get DEFAULT_DATABASE_USERNAME() {
    return 'aenode';
  }

  get DEFAULT_DATABASE_PASSWORD() {
    return `password`;
  }
  get DEFAULT_ROOT_USERNAME() {
    return `aenode`;
  }

  get DEFAULT_ROOT_PASSWORD() {
    return `!Password123.`;
  }

  get DEFAULT_JWT_SECRET() {
    return randomUUIDv7();
  }

  get DEFAULT_ENCRIPTION_SECRET() {
    return randomBytes(32);
  }

  get APP_NAME() {
    return this.getOrThrow('APP_NAME');
  }

  get DESCRIPTION() {
    return this.get('DESCRIPTION', this.DEFAULT_DESCRIPTION);
  }

  get PORT() {
    return this.get('PORT', this.DEFAULT_PORT);
  }

  get ALLOWED_ORIGINS() {
    const result = this.get('ALLOWED_ORIGINS', this.DEFAULT_ALLOWED_ORIGINS);
    return result?.split(',');
  }

  get DATABASE_URL() {
    return this.get('DATABASE_URL', this.DEFAULT_DATABASE_URL);
  }
  get DATABASE_NAME() {
    return this.get('DATABASE_NAME', this.DEFAULT_DATABASE_NAME);
  }

  get JWT_SECRET() {
    return this.get('JWT_SECRET', this.DEFAULT_JWT_SECRET);
  }

  get ENCRIPTION_SECRET() {
    return this.get('ENCRIPTION_SECRET', this.DEFAULT_ENCRIPTION_SECRET);
  }

  get DATABASE_USERNAME() {
    return this.get('DATABASE_USERNAME', this.DEFAULT_DATABASE_USERNAME);
  }
  get DATABASE_PASSWORD() {
    return this.get('DATABASE_PASSWORD', this.DEFAULT_DATABASE_PASSWORD);
  }
  get ROOT_USERNAME() {
    return this.get('ROOT_USERNAME', this.DEFAULT_ROOT_USERNAME);
  }

  get ROOT_PASSWORD() {
    return this.get('ROOT_PASSWORD', this.DEFAULT_ROOT_PASSWORD);
  }
}
