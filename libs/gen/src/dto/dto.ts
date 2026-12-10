import type { ModelSchema } from '@aenode/schema';

export function dto(model: ModelSchema): string {
  console.log(model.name);

  return '';
}
