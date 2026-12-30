import { Controller, Get, Logger, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';

@Controller()
export class AppController {
  @Get()
  app() {
    return { message: 'hello' };
  }
}

@Module({
  imports: [ConfigModule.forRoot({ cache: true })],
  controllers: [AppController],
})
export class AppModule {}
export async function boot() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  const port = config.get<number>('PORT', 3000);
  const appName = config.get<string>('APP_NAME', 'sample-api');
  const loger = new Logger(appName);
  await app.listen(port);

  const url = await app.getUrl();
  loger.log(`Up and running at ${url}`);
}
