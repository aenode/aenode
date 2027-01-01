import { AppConfigService } from '@aenode/nest-config';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';

@Module({
  imports: [ConfigModule.forRoot({ cache: true, isGlobal: true })],
  controllers: [AppController],
  providers: [AppConfigService],
})
export class AppModule {}
