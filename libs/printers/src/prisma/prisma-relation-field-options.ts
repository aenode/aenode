import { names } from '@aenode/names';
import type { RelationField } from '@aenode/schema';

export function prismaRelationReferenceFieldOptions(field: RelationField) {
  if (field.relationName) {
    return `@relation("${field.relationName}")`;
  }
  return '';
}

export function prismaRelationFieldOptions(field: RelationField): string {
  const options = new Set<string>();

  options.add(`"${field.name}"`);

  options.add(`fields: [ ${names(field.name + '_id').camel} ]`);
  options.add(`references: [ id ]`);

  if (field.onUpdate) {
    options.add(`onUpdate: ${field.onUpdate}`);
  } else if (field.required) {
    options.add(`onUpdate: Cascade`);
  }

  if (field.onDelete) {
    options.add(`onDelete: ${field.onDelete}`);
  } else if (field.required && field.unique !== true) {
    options.add(`onDelete: Restrict`);
  } else if (field.unique) {
    options.add(`onDelete: Cascade`);
  }

  const o = [...options].join(', ');
  return `@relation(${o})`;
}
