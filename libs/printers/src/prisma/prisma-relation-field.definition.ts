import { names } from '@aenode/names';
import type { RelationField } from '@aenode/schema';
import { arrayMarker } from '../common/array-marker.js';
import { joinLines } from '../common/join.js';
import { optionalMarker } from '../common/optional-marker.js';
import { prismaFieldOptions } from './prisma-field-options.js';
import { prismaRelationFieldOptions } from './prisma-relation-field-options.js';

export function prismaRelationFieldDefinition(field: RelationField): string {
  const { pascal: modelName } = names(field.modelName);
  const { camel: referenceName } = names(field.name);
  const { camel: foreignIdName } = names(field.name + '_id');

  return joinLines([
    `${referenceName} ${modelName}${optionalMarker(field.required)}${prismaRelationFieldOptions(field)}`,
    `${foreignIdName} Int ${prismaFieldOptions({ name: foreignIdName, type: 'number', required: field.required, unique: field.unique })}`,
  ]);
}

export function prismaRelationReferenceDefinition(
  name: string,
  modelName: string,
  field: RelationField,
) {
  const { camel: fieldName } = names(name);
  const { pascal: model } = names(modelName);

  const isArray = field.unique !== true;
  const isRequired = false;
  const relationName = `@relation("${field.name}")`;

  return `${fieldName} ${model}${optionalMarker(isRequired && !isArray)}${arrayMarker(isArray)}${relationName}`;
}

// export function prismaRelationFieldModelDefinition(
//   field: RelationField,
//   options: string,
// ): string {
//   return `${field.name} ${field.modelName}${arrayMarker()}${optionalMarker(field.required && field.isArray !== true)} ${options}`;
// }
