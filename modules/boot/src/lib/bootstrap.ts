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
  guargs?: CanActivate[];
  pipes?: PipeTransform[];
  filters?: ExceptionFilter[];
};

export async function bootstrap(options: BootstrapOptions) {
  const app = await NestFactory.create(options.appModule);

  const config = app.get(ConfigService);

  const NAME = config.getOrThrow<string>('NAME');
  const TITLE = config.getOrThrow<string>('TITLE');
  const DESCRIPTION = config.getOrThrow<string>('DESCRIPTION');
  const PORT = config.getOrThrow<number>('PORT');

  const logger = new Logger(NAME);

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
      .setTitle(TITLE)
      .setDescription(DESCRIPTION)
      .build();

    const swaggerDoc = SwaggerModule.createDocument(app, swaggerConfig, {
      autoTagControllers: true,
    });
    SwaggerModule.setup('docs', app, swaggerDoc);
  }

  app.enableShutdownHooks();
  app.enableCors({ origin: '*' });

  await app.listen(PORT);

  logger.log(`up and running at ${await app.getUrl()}`);
  logger.log(`swagger-ui at ${await app.getUrl()}/docs`);
}
