import { names } from '@aenode/names';
import type { RelationField } from '@aenode/schema';
import { arrayMarker } from '../common/array-marker.js';
import { alignAndJoinLines } from '../common/join.js';
import { prismaOptionalMarker } from '../common/optional-marker.js';
import { prismaFieldOptions } from './prisma-field-options.js';
import { prismaRelationFieldOptions } from './prisma-relation-field-options.js';

/**
 *
 * @param sourceModelName the model name the relation is defined in
 * @param field the field options
 * @returns string
 */
export function prismaRelelationReferenceDefinition(
  field: RelationField,
  sourceModelName: string,
) {
  const sourceModelNames = names(sourceModelName);
  const targetModelNames = names(field.modelName);
  const isArray = field.unique !== true;
  const isPlural = isArray ? 's' : '';

  const __fieldName =
    sourceModelNames.camel === targetModelNames.camel
      ? field.name + '_' + sourceModelName
      : sourceModelName;

  const { camel: fieldName, pascal: modelName } = names(__fieldName);

  return alignAndJoinLines([
    `${fieldName}${isPlural} ${modelName}${arrayMarker(isArray)}${prismaOptionalMarker({ ...field, isArray })} @relation("${field.name}")`,
  ]);
}

export function prismaRelationFieldDefinition(field: RelationField): string {
  const { pascal: targetModelName } = names(field.modelName);
  const { camel: referenceName } = names(field.name);
  const { camel: foreignIdName } = names(field.name + '_id');

  return alignAndJoinLines([
    `${referenceName} ${targetModelName}${prismaOptionalMarker(field)} ${prismaRelationFieldOptions(field)}`,
    `${foreignIdName} Int${prismaOptionalMarker(field)} ${prismaFieldOptions({ name: foreignIdName, type: 'number', required: field.required, unique: field.unique })}`,
  ]);
}
