import type { Model } from '@aenode/schema';

export function dtoClassImport(model: Model) {
  return `${model.name}`;
}
