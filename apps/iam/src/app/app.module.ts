import { AuthModule } from '@aenode/auth';
import { PrismaClient } from '@aenode/iam-db/client';
import { InjectPrismaClient, PrismaClientModule } from '@aenode/prisma';
import { Module, type OnApplicationShutdown } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { ApiModule } from '../api/api.module.js';
import { HealthModule } from '../health/health.module.js';
import { AppController } from './app.controller.js';
import { SeedModule } from './seed.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ cache: true }),
    HealthModule,
    EventEmitterModule.forRoot({ delimiter: '.' }),
    ScheduleModule.forRoot(),
    AuthModule.forRoot(),
    ApiModule,
    PrismaClientModule.forRoot(PrismaClient),
    SeedModule,
  ],
  controllers: [AppController],
})
export class AppModule implements OnApplicationShutdown {
  constructor(@InjectPrismaClient() protected readonly client: PrismaClient) {}

  async onApplicationShutdown() {
    await this.client.$disconnect();
  }
}
