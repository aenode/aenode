import { names } from '@aenode/names';
import type { EnumModel } from '@aenode/schema';
import { alignAndJoinLines, joinLines } from '../common/join.js';

export function prismaEnumModel(model: EnumModel): string {
  const { pascal: modelName } = names(model.name);
  return joinLines([
    `enum ${modelName} {`,
    alignAndJoinLines(model.values),
    `}`,
  ]);
}
