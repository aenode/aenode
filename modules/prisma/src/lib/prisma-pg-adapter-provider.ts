import type { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { Duration, Env } from './env.js';

export const PRISMA_PG_ADAPTER_TOKEN = 'PRISMA_PG_ADAPTER_TOKEN';

export function getPrismaPgAdapterToken(connectionName: string | undefined) {
  return [connectionName, PRISMA_PG_ADAPTER_TOKEN]
    .filter((e) => e)
    .map((e) => e?.toUpperCase())
    .join('_');
}

export function providePgAdapter(connectionName: string | undefined): Provider {
  return {
    provide: getPrismaPgAdapterToken(connectionName),
    inject: [ConfigService],
    useFactory(config: ConfigService) {
      const SCHEMA = config.get(Env.DATABASE_SCHEMA, 'public');

      const URL = config.getOrThrow(Env.DATABASE_URL);

      const CONNECTION_TIMEOUT_MILLIS = config.get(
        Env.CONNECTION_TIMEOUT_MILLIS,
        Duration.SECONDS_5,
      );

      const IDLE_TIMEOUT_MILLIS = config.get(
        Env.IDLE_TIMEOUT_MILLIS,
        Duration.SECONDS_10,
      );

      const LOCK_TIMEOUT = config.get(Env.LOCK_TIMEOUT, Duration.MINUTES_5);

      const MAX = config.get(Env.MAX, 10);

      const MAX_USES = config.get(Env.MAX_USES, 7500);

      const QUERY_TIMEOUT = config.get(Env.QUERY_TIMEOUT, Duration.SECONDS_5);

      const STATEMENT_TIMEOUT = config.get(
        Env.STATEMENT_TIMEOUT,
        Duration.SECONDS_5,
      );

      const adapter = new PrismaPg(
        {
          connectionString: URL,
          connectionTimeoutMillis: CONNECTION_TIMEOUT_MILLIS,
          idleTimeoutMillis: IDLE_TIMEOUT_MILLIS,
          lock_timeout: LOCK_TIMEOUT,
          max: MAX,
          maxUses: MAX_USES,
          query_timeout: QUERY_TIMEOUT,
          statement_timeout: STATEMENT_TIMEOUT,
        },

        { schema: SCHEMA },
      );

      return adapter;
    },
  };
}
