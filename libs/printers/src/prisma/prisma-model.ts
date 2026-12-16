import { names } from '@aenode/names';
import type { Model, ModelField, RelationField } from '@aenode/schema';
import { alignAndJoinLines, joinLines } from '../common/join.js';
import { prismaCommonFields } from './prisma-common-fields.js';
import { prismaFieldDefinition } from './prisma-field-definition.js';
import { prismaFieldOptions } from './prisma-field-options.js';
import { prismaRelationFieldDefinition } from './prisma-relation-field.definition.js';

export function prismaModel(model: Model, references: string) {
  const { pascal: modelName, snake: modelTableName } = names(model.name);

  const fields = Object.values(model.fields ?? {}) as ModelField[];
  const relations = Object.values(model.relations ?? {}) as RelationField[];

  const fieldsContent = fields.map((field) =>
    prismaFieldDefinition(field, prismaFieldOptions(field)),
  );

  const relationsContent = relations.map((field) =>
    prismaRelationFieldDefinition(field),
  );

  const uniques =
    model.uniques?.map((e) => {
      return e ? `@@unique([${e}])` : '';
    }) ?? [];

  const indexes =
    model.indexes?.map((e) => {
      return e ? `@@index([${e}])` : '';
    }) ?? [];

  return joinLines([
    `model ${modelName} {`,
    prismaCommonFields(),

    ...fieldsContent,
    ...relationsContent,
    references,
    alignAndJoinLines([...uniques, ...indexes]),
    `  @map("${modelTableName}s")`,
    '}',
  ]);
}
