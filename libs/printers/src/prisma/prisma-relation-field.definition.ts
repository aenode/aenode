import type { ModelField } from '@aenode/schema';
import { prismaRelationFieldOptions } from './prisma-relation-field-options.js';

export function prismaRelationFieldDefinition(
  field: ModelField & { type: 'relation' },
): string {
  const referenceFieldOptions = prismaRelationFieldOptions(field);

  // TODO: complete this
  return '' + referenceFieldOptions;
}
