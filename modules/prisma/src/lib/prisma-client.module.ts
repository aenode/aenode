import { names } from '@aenode/names';
import { type DynamicModule, Module, type Type } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import type { PrismaClient } from '@prisma/client/extension';
import {
  getPrismaClientToken,
  providePrismaClient,
} from './prisma-client.provider.js';
import {
  getPrismaDelegateToken,
  providePrismaDelegate,
} from './prisma-delegate.provider.js';
import {
  getPrismaPgAdapterToken,
  providePgAdapter,
} from './prisma-pg-adapter-provider.js';

@Module({
  imports: [ConfigModule],
})
export class PrismaClientModule {
  static forRoot(
    prismaClient: Type<PrismaClient>,
    connectionName?: string,
  ): DynamicModule {
    return {
      module: PrismaClientModule,
      global: true,
      providers: [
        providePgAdapter(connectionName),
        providePrismaClient(prismaClient, connectionName),
      ],
      exports: [
        getPrismaPgAdapterToken(connectionName),
        getPrismaClientToken(connectionName),
      ],
    };
  }

  static forFeature(
    modelNames: string[],
    connectionName?: string,
  ): DynamicModule {
    const providers = modelNames
      .map((modelName) => names(modelName).camel)
      .map((modelName) => {
        return providePrismaDelegate(modelName, connectionName);
      });

    const exportTokens = modelNames
      .map((modelName) => names(modelName).camel)
      .map((modelName) => {
        return getPrismaDelegateToken(modelName, connectionName);
      });

    return {
      module: PrismaClientModule,
      providers: [...providers],
      exports: [...exportTokens],
    };
  }
}
