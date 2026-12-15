import type {
  EnumModelSchema,
  ModelFieldSchema,
  ModelSchema,
  ProjectSchema,
  RelationFieldSchema,
} from './schema.js';

type RequiredProperties<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type ModelField = RequiredProperties<ModelFieldSchema, 'name' | 'type'>;

export type RelationField = RequiredProperties<RelationFieldSchema, 'name'>;

export type Model = RequiredProperties<ModelSchema, 'name'>;

export type EnumModel = RequiredProperties<EnumModelSchema, 'name'>;

export type Project = ProjectSchema;
