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
  definedModelName: string,
  propertyName: string,
  options: RelationOptions,
): NormalizedRelationOptions {
  const { camel: name, snake: columnName } = names(
    options.name ?? propertyName,
  );
  const { pascal: ModelName } = names(options.model);
  const relationName = names(`${definedModelName}_${propertyName}`).snake;

  if (options.type === 'relation')
    if (options.required) {
      options.onDelete ??= 'Cascade';
    } else {
      options.onDelete ??= 'SetNull';
    }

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
