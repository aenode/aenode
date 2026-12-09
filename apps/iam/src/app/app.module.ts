import {
  AuthModule,
  provideSessionService,
  provideUserService,
} from '@aenode/auth';
import { PrismaClient } from '@aenode/iam-db/client';
import { InjectPrismaClient, PrismaClientModule } from '@aenode/prisma';
import { Module, type OnApplicationShutdown } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { ApiModule } from '../api/api.module.js';
import {
  SessionDataModule,
  SessionService,
  UserDataModule,
  UserService,
} from '../data/index.js';
import { HealthModule } from '../health/health.module.js';
import { AppController } from './app.controller.js';
import { SeedModule } from './seed.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ cache: true }),
    HealthModule,
    EventEmitterModule.forRoot({ delimiter: '.' }),
    ScheduleModule.forRoot(),

    ApiModule,
    PrismaClientModule.forRoot(PrismaClient),
    SeedModule,
    AuthModule.forRoot({
      imports: [UserDataModule, SessionDataModule],
      providers: [
        provideSessionService(SessionService),
        provideUserService(UserService),
      ],
    }),
  ],
  controllers: [AppController],
})
export class AppModule implements OnApplicationShutdown {
  constructor(@InjectPrismaClient() protected readonly client: PrismaClient) {}

  async onApplicationShutdown() {
    await this.client.$disconnect();
  }
}
