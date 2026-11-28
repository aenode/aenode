import '@nestjs/platform-express';
//
import { Logger, type Type } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export async function boot(appModule: Type) {
  const app =
    await NestFactory.create<NestExpressApplication>(appModule);
  const config = app.get(ConfigService);

  const NAME = config.getOrThrow<string>('NAME');
  const TITLE = config.getOrThrow<string>('TITLE');
  const DESCRIPTION = config.getOrThrow<string>('DESCRIPTION');
  const PORT = config.getOrThrow<number>('PORT');

  const logger = new Logger(NAME);

  app.setGlobalPrefix('api', {
    exclude: ['health/{*path}', 'docs/{*path}'],
  });

  {
    const swaggerConfig = new DocumentBuilder()
      .addBearerAuth()
      .setTitle(TITLE)
      .setDescription(DESCRIPTION)
      .build();

    const swaggerDoc = SwaggerModule.createDocument(
      app,
      swaggerConfig,
      { autoTagControllers: true },
    );
    SwaggerModule.setup('docs', app, swaggerDoc);
  }

  app.enableShutdownHooks();
  app.enableCors({ origin: '*' });

  await app.listen(PORT);

  logger.log(`up and running at ${await app.getUrl()}`);
}
