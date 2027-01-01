import { AppConfigService } from '@aenode/nest-config';
import { HealthModule } from '@aenode/nest-health';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { SampleController } from './sample.controller.js';

@Module({
  imports: [ConfigModule.forRoot({ cache: true, isGlobal: true }), HealthModule],
  controllers: [AppController, SampleController],
  providers: [AppConfigService],
})
export class AppModule {}
