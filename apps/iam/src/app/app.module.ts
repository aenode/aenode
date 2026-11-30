import { AuthModule } from '@aenode/auth';
import { PrismaClient } from '@aenode/iam-db/client';
import type { UserCreateDto } from '@aenode/iam-db/nestjs';
import { InjectPrismaClient, PrismaClientModule } from '@aenode/prisma';
import {
  Module,
  type OnApplicationShutdown,
  type OnModuleInit,
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { DataModule } from '../data/data.module.js';
import { UserService } from '../data/user/user.service.js';
import { HealthModule } from '../health/health.module.js';
import { AppController } from './app.controller.js';
import { ResourcesModule } from './resources/resources.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ cache: true }),
    HealthModule,
    EventEmitterModule.forRoot({ delimiter: '.' }),
    ScheduleModule.forRoot(),
    AuthModule,
    PrismaClientModule.forRoot(PrismaClient),

    DataModule,
    ResourcesModule,
  ],
  controllers: [AppController],
})
export class AppModule implements OnModuleInit, OnApplicationShutdown {
  constructor(
    @InjectPrismaClient() protected readonly client: PrismaClient,
    protected readonly userService: UserService,
  ) {}

  async onModuleInit() {
    const data: UserCreateDto = {
      username: 'aenode+root@proton.me',
      firstName: 'Ahmet',
      lastName: 'Emrebas',
      password: '!Password123.',
      tags: [],
    };

    this.userService.upsertOneByUsername(data);
  }
  async onApplicationShutdown() {
    await this.client.$disconnect();
  }
}
