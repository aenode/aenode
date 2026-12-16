import { names } from '@aenode/names';
import type { ModelField } from '@aenode/schema';
import { alignAndJoinLines } from '../common/join.js';
import { prismaOptionalMarker } from '../common/optional-marker.js';
import { prismaType } from './prisma-type.js';

export function prismaFieldDefinition(field: ModelField, options: string) {
  const { camel: fieldName } = names(field.name);
  return alignAndJoinLines([
    `${fieldName} ${prismaType(field)}${prismaOptionalMarker(field)} ${options}`.trim(),
  ]);
}
