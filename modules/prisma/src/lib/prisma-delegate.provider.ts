import { type Provider, Inject } from '@nestjs/common';
import { getPrismaClientToken } from './prisma-client.provider.js';

export const PRISMA_DELEGATE_TOKEN = 'PRISMA_DELEGATE_TOKEN';

export function getPrismaDelegateToken(
  modelName: string,
  connectionName: string | undefined,
): string {
  return [connectionName, modelName, PRISMA_DELEGATE_TOKEN]
    .filter((e) => e)
    .map((e) => e?.toUpperCase())
    .join('_');
}

export function providePrismaDelegate<T extends { [name: string]: unknown }>(
  modelName: string,
  connectionName: string | undefined,
): Provider {
  return {
    provide: getPrismaDelegateToken(modelName, connectionName),
    inject: [getPrismaClientToken(connectionName)],
    useFactory(client: T) {
      return client[modelName];
    },
  };
}

export function InjectPrismaDelegate(
  modelName: string,
  connectionName?: string,
): ParameterDecorator {
  return (...args) => {
    Inject(getPrismaDelegateToken(modelName, connectionName))(...args);
  };
}
