import type { CommonFieldOptionsSchema, ModelField } from '@aenode/schema';

export function isInputField(field: CommonFieldOptionsSchema): boolean {
  if (
    field.internal ||
    field.generated ||
    field.in === 'path' ||
    field.in === 'query' ||
    field.in === 'di'
  ) {
    return false;
  }
  return true;
}

export function isUpdateField(field: ModelField): boolean {
  return isInputField(field) && !field.readonly && !field.writeonly;
}
