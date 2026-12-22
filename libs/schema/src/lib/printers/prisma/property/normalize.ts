import { names } from '@aenode/names';
import type {
  NormalizedPropertyOptions,
  NormalizedRelationOptions,
  PropertyOptions,
  RelationOptions,
} from '@aenode/schema';

export function normalizePropertyOptions(
  propertyName: string,
  options: PropertyOptions,
): NormalizedPropertyOptions {
  const { camel: name, snake: columnName } = names(propertyName);
  return { ...options, name, columnName };
}

export function normalizeRelationOptions(
  propertyName: string,
  options: RelationOptions,
): NormalizedRelationOptions {
  const { camel: name, snake: columnName } = names(
    options.name ?? propertyName,
  );
  const { pascal: ModelName } = names(options.model);
  const relationName = names(`${options.model}${propertyName}`).snake;
  return {
    ...options,
    model: ModelName,
    name,
    columnName,
    relationName,
  };
}

export function toPropertyOptions(
  options: NormalizedRelationOptions,
): NormalizedPropertyOptions {
  return {
    ...options,
    type: 'number',
    name: options.name,
    columnName: options.columnName,
    required: options.required,
    unique: options.unique,
  };
}

export function toTargetReferenceOptions(
  modelName: string,
  options: NormalizedRelationOptions,
): NormalizedRelationOptions & { type: 'reference' } {
  return {
    model: modelName,
    relationName: options.relationName,
    type: 'reference',
    columnName: options.columnName,
    name: options.name,
    isArray: options.unique ? true : false,
  };
}
