import type { ModelFieldSchema, ModelSchema } from './schema.js';

type RequiredProperties<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type ModelField = RequiredProperties<ModelFieldSchema, 'name' | 'type'>;
export type Model = RequiredProperties<ModelSchema, 'name'>;
