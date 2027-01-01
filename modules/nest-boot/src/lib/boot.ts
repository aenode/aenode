import { AppConfigService } from '@aenode/nest-config';
import {
  Logger,
  type ExceptionFilter,
  type NestInterceptor,
  type NestMiddleware,
  type PipeTransform,
  type Type,
} from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';

export type BootOptions = {
  module: Type;
  middlewares?: NestMiddleware[];
  interceptors?: NestInterceptor[];
  filters?: ExceptionFilter[];
  pipes?: PipeTransform[];
};

/**
 * Boot nestjs application
 * @param options
 */
export async function boot(options: BootOptions) {
  const app = await NestFactory.create<NestExpressApplication>(options.module);
  const config = app.get(AppConfigService);

  app.setGlobalPrefix('api', {
    exclude: ['health/{*path}', 'docs/{*path}'],
  });

  app.use(helmet());
  app.enableCors({ origin: config.ALLOWED_ORIGINS });
  app.enableShutdownHooks();

  options.middlewares?.forEach((c) => app.use(c));
  options.interceptors?.forEach((c) => app.useGlobalInterceptors(c));
  options.pipes?.forEach((c) => app.useGlobalPipes(c));
  options.filters?.forEach((c) => app.useGlobalFilters(c));

  swaggerConfig: {
    const swaggerConfig = new DocumentBuilder()
      .setTitle(config.APP_NAME)
      .setDescription(config.DESCRIPTION)
      .addBearerAuth()
      .addCookieAuth()
      .build();

    const doc = SwaggerModule.createDocument(app, swaggerConfig, { autoTagControllers: true });

    SwaggerModule.setup('docs', app, doc);
  }

  const loger = new Logger(config.APP_NAME);

  await app.listen(config.PORT);

  const url = await app.getUrl();
  loger.log(`Running  at ${url}`);
  loger.log(`Swagger doc ${url}/docs`);
}
