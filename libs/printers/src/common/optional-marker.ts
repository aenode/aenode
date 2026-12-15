import type { ModelField, RelationField } from '@aenode/schema';

export function optionalMarker(isRequired?: boolean) {
  return isRequired ? '' : '?';
}

export function prismaOptionalMarker(field: ModelField | RelationField) {
  if (field.isArray) {
    return '';
  }

  if (!field.required) {
    return '?';
  }
  return '';
}
