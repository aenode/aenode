import { names } from '@aenode/names';
import { alignAndJoinLines, joinLines } from '../common/join.js';
import { prismaCommonFields } from './prisma-common-fields.js';

export function prismaJunctionField(modelName: string) {
  const { pascal: _ModelName, camel: _FieldName } = names(modelName);
  const { camel: _idName, snake: _id_name } = names(_FieldName + '_Id');

  return alignAndJoinLines(
    [
      `${_FieldName} ${_ModelName} @relation(fields: [${_idName}], references: [id], onUpdate: Cascade, onDelete: Cascade)`,
      `${_idName} Int @map("${_id_name}")`,
    ],
    2,
  );
}
export function prismaJunctionModel(
  modelName: string,
  junctionModelNames: string[],
) {
  const { pascal: _ModelName, snake: _table_name } = names(
    `${modelName}_${junctionModelNames.join('_')}`,
  );

  const fields = [modelName, ...junctionModelNames].map((e) =>
    prismaJunctionField(e),
  );

  const uniques = [modelName, ...junctionModelNames]
    .map((e) => {
      return names(e + '_id').camel;
    })
    .join(', ');
  return joinLines([
    `model ${_ModelName} {`,
    prismaCommonFields(),
    joinLines(fields),
    `  @unique([${uniques}])`,
    `  @map("${_table_name}")`,
    `}`,
  ]);
}
