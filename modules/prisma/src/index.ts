// @index([ './**/*.ts','!./**/*.spec.ts', '!./plugin'], f => `export * from '${f.path}.js'`)
export * from './lib/env.js';
export * from './lib/prisma-client.module.js';
export * from './lib/prisma-client.provider.js';
export * from './lib/prisma-delegate.provider.js';
export * from './lib/prisma-pg-adapter-provider.js';

