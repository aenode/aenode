import { Inject, type Provider, type Type } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import type { PrismaClient } from '@prisma/client/extension';
import { getPrismaPgAdapterToken } from './prisma-pg-adapter-provider.js';

export const PRISMA_CLIENT_TOKEN = 'PRISMA_CLIENT_TOKEN';

export function getPrismaClientToken(
  connectionName: string | undefined,
): string {
  return [connectionName, PRISMA_CLIENT_TOKEN]
    .filter((e) => e)
    .map((e) => e?.toUpperCase())
    .join('_');
}

export function providePrismaClient(
  client: Type<PrismaClient>,
  connectionName: string | undefined,
): Provider {
  return {
    provide: getPrismaClientToken(connectionName),
    inject: [getPrismaPgAdapterToken(connectionName)],
    useFactory(adapter: PrismaPg) {
      return new client({ adapter });
    },
  };
}

export function InjectPrismaClient(
  connectionName?: string,
): ParameterDecorator {
  return (...args) => {
    Inject(getPrismaClientToken(connectionName))(...args);
  };
}
