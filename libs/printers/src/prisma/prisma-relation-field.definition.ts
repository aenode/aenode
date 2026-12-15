import { names } from '@aenode/names';
import type { RelationField } from '@aenode/schema';
import { arrayMarker } from '../common/array-marker.js';
import { optionalMarker } from '../common/optional-marker.js';
import { prismaFieldOptions } from './prisma-field-options.js';

export function prismaRelationFieldDefinition(field: RelationField): string {
  const { camel: fieldName } = names(field.name + '_id');
  return `${fieldName} Int ${prismaFieldOptions({ name: fieldName, type: 'number', required: field.required, unique: field.unique })}`;
}

export function prismaRelationFieldModelDefinition(
  field: RelationField,
  options: string,
): string {
  return `${field.name} ${field.modelName}${arrayMarker()}${optionalMarker(field.required && field.isArray !== true)} ${options}`;
}
