import type { ModelField } from '@aenode/schema';

export function prismaRelationReferenceFieldOptions(
  field: ModelField & { type: 'relation' },
) {
  if (field.isReference) {
    if (field.relationName) {
      return `@relation("${field.relationName}")`;
    }
  }
  return '';
}

export function prismaRelationFieldOptions(
  field: ModelField & { type: 'relation' },
): string {
  const options = new Set<string>();

  if (field.relationName) {
    options.add(`"${field.relationName}"`);
  }

  
  if (field.fields && field.fields.length > 0) {
    options.add(`fields: [${field.fields}]`);
  } else {
    throw new Error('fields is required!');
  }

  if (field.references && field.references.length > 0) {
    options.add(`references: [${field.references}]`);
  } else {
    throw new Error('references is required ');
  }

  if (field.references.length !== field.fields.length) {
    throw new Error('fields and references does not match!');
  }

  if (field.onUpdate) {
    options.add(`onUpdate: ${field.onUpdate}`);
  }

  if (field.onDelete) {
    options.add(`onDelete: ${field.onDelete}`);
  }

  const o = [...options].join(', ');
  return `@relation(${o})`;
}
