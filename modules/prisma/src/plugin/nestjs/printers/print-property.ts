import type { DMMF } from '@prisma/generator-helper';
import { FieldMetadata } from '../../helpers/field-metadata.js';
import { toWritableOptions } from '../../helpers/to-writable-options.js';

export function __printProperty(
  name: string,
  isRequired: boolean,
  options: string,
  type: string,
): string {
  return `@Prop(${options}) ${name}${isRequired ? '' : '?'}: ${type}`;
}

export function printProjectionProperty(field: DMMF.Field): string {
  return __printProperty(field.name, false, '', 'boolean');
}

export function printProperty(field: DMMF.Field, isRequired?: boolean) {
  const meta = new FieldMetadata(field);

  isRequired ??= meta.required === true;

  return __printProperty(
    field.name,
    isRequired,
    toWritableOptions(meta),
    meta.tsType,
  );
}

export function printWhereProperty(field: DMMF.Field) {
  const meta = new FieldMetadata(field);

  return __printProperty(field.name, false, ``, meta.filterType);
}

export function printOrderByProperty(field: DMMF.Field) {
  return __printProperty(
    field.name,
    false,
    `{ enum:P.Prisma.SortOrder }`,
    `P.Prisma.SortOrder`,
  );
}
