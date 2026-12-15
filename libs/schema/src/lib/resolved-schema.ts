import type {
  EnumModelSchema,
  FieldType,
  JunctionModelSchema,
  ModelFieldSchema,
  ModelSchema,
  ProjectSchema,
} from './schema.js';

type RequiredProperties<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type ModelField = RequiredProperties<ModelFieldSchema, 'name' | 'type'>;
export type NoneRelationModelField = ModelField & {
  type: Exclude<FieldType, 'relation'>;
};


export type RelationField = ModelField & { type: 'relation' };

export type Model = RequiredProperties<ModelSchema, 'name'>;

export type JunctionModel = RequiredProperties<JunctionModelSchema, 'name'>;
export type EnumModel = RequiredProperties<EnumModelSchema, 'name'>;

export type Project = ProjectSchema;
