// @index(['./**/*.ts', '!./**/*.spec.ts', '!./main.ts'], f => `export * from '${f.path}.js'`)
export * from './app/app-config.service.js';
export * from './app/app.controller.js';
export * from './app/app.module.js';
export * from './app/resources/resources.module.js';
export * from './app/resources/user/user.controller.js';
export * from './app/resources/user/user.module.js';
export * from './data/data.module.js';
export * from './data/user/dtos/user-create.dto.js';
export * from './data/user/dtos/user-update.dto.js';
export * from './data/user/user-data.module.js';
export * from './data/user/user.service.js';
export * from './health/health.controller.js';
export * from './health/health.module.js';

