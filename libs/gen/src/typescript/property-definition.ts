import type { NoneRelationModelField } from '@aenode/schema';
import { joinLines, optionalMarker } from '../common/index.js';
import { propertyComments } from './property-comments.js';
import { propertyType } from './property-type.js';

export function propertyDefinition(field: NoneRelationModelField) {
  return joinLines(
    propertyComments(field.description ?? ''),
    `${field.name}${optionalMarker(field.required)}: ${propertyType(field.type, field.isArray)};`,
  );
}
