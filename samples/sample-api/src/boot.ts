import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app/app.module.js';
import { Logger } from '@nestjs/common';

export async function boot() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const config = app.get(ConfigService);

  const port = config.get<number>('PORT', 3000);
  const appName = config.get<string>('APP_NAME', 'sample-api');
  const loger = new Logger(appName);
  await app.listen(port);

  const url = await app.getUrl();
  loger.log(`Up and running at ${url}`);
}
