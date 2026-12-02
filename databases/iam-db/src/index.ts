// @index([ './**/*.ts','!./**/*.spec.ts'], f => `export * from '${f.path}.js'`)
export * as nestjs from './generated/nestjs/index.js';
export * as client from './generated/prisma/client.js';
export * as prismaNamespace from './generated/prisma/internal/prismaNamespace.js';
export * as models from './generated/prisma/models.js';

