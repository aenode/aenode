import type { NormalizedEnumModel } from '@aenode/schema';

export function enumModel(model: NormalizedEnumModel): string {
  return [
    `enum ${model.name} {`,
    model.values.map((v) => `  ${v}`).join('\n'),
    `}`,
  ].join('\n');
}
