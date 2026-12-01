import {
  Logger,
  type CanActivate,
  type ExceptionFilter,
  type NestInterceptor,
  type NestMiddleware,
  type PipeTransform,
  type Type,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export type BootstrapOptions = {
  appModule: Type;
  middlewares?: NestMiddleware[];
  interceptors?: NestInterceptor[];
  guards?: CanActivate[];
  pipes?: PipeTransform[];
  filters?: ExceptionFilter[];
};

export async function bootstrap(options: BootstrapOptions) {
  const app = await NestFactory.create(options.appModule);

  const config = app.get(ConfigService);

  const APP_NAME = config.getOrThrow<string>('APP_NAME');
  const DESCRIPTION = config.getOrThrow<string>('DESCRIPTION');
  const PORT = Number(config.getOrThrow<number>('PORT'));

  const logger = new Logger(APP_NAME);

  if (options.middlewares && options.middlewares.length > 0) {
    app.use(...options.middlewares);
  }

  if (options.interceptors && options.interceptors.length > 0) {
    app.useGlobalInterceptors(...options.interceptors);
  }

  if (options.pipes && options.pipes.length > 0) {
    app.useGlobalPipes(...options.pipes);
  }

  if (options.filters && options.filters.length > 0) {
    app.useGlobalFilters(...options.filters);
  }

  app.setGlobalPrefix('api', {
    exclude: ['health/{*path}', 'docs/{*path}'],
  });

  {
    const swaggerConfig = new DocumentBuilder()
      .addBearerAuth()
      .setTitle(APP_NAME)
      .setDescription(DESCRIPTION)
      .build();

    const swaggerDoc = SwaggerModule.createDocument(app, swaggerConfig, {
      autoTagControllers: true,
    });

    SwaggerModule.setup('docs', app, swaggerDoc, {
      patchDocumentOnRequest(_req, _res, doc) {
        return doc;
      },
    });
  }

  app.enableShutdownHooks();
  app.enableCors({ origin: '*' });

  await app.listen(PORT);

  logger.log(`up and running at ${await app.getUrl()}`);
  logger.log(`swagger-ui at ${await app.getUrl()}/docs`);
}
