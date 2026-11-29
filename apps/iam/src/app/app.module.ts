import { AuthModule } from '@aenode/auth';
import { PrismaClient } from '@aenode/iam-db/client';
import { InjectPrismaClient, PrismaClientModule } from '@aenode/prisma';
import {
  Module,
  type OnApplicationShutdown,
  type OnModuleInit,
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { randomUUID } from 'node:crypto';
import { DataModule } from '../data/data.module.js';
import { UserService } from '../data/user/user.service.js';
import { HealthModule } from '../health/health.module.js';
import { AppConfigService } from './app-config.service.js';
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
  providers: [AppConfigService],
})
export class AppModule implements OnModuleInit, OnApplicationShutdown {
  constructor(
    @InjectPrismaClient() protected readonly client: PrismaClient,
    protected readonly userService: UserService,
  ) {}

  async onModuleInit() {
    const user = await this.userService.create({
      username: 'aenode+root@proton.me',
      firstName: 'Ahmet',
      lastName: 'Emrebas',
      password: '!Password123.',
      uuid: randomUUID(),
    });
    console.log(user);
  }
  async onApplicationShutdown() {
    await this.client.$disconnect();
  }
}
