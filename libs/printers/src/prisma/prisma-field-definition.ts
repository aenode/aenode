import type { NoneRelationModelField } from '@aenode/schema';
import { optionalMarker } from '../common/optional-marker.js';
import { prismaType } from './prisma-type.js';

export function prismaFieldDefinition(field: NoneRelationModelField) {
  return `${field.name} ${prismaType(field)}${optionalMarker(field.required == true && field.isArray !== true)}`;
}
