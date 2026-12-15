import type { Model, ModelField, RelationField } from '@aenode/schema';
import { alignAndJoinLines, joinLines } from '../common/join.js';
import { prismaFieldDefinition } from './prisma-field-definition.js';
import { prismaRelationFieldDefinition } from './prisma-relation-field.definition.js';

export function prismaModel(modelName: string, model: Model) {
  const fields = Object.entries(model.fields ?? {}).map(([key, value]) => {
    return {
      name: key,
      ...value,
    } as ModelField;
  });

  const relations = Object.entries(model.relations ?? {}).map(
    ([key, value]) => {
      return { name: key, ...value } as RelationField;
    },
  );

  const fieldsContent = fields.map((field) => prismaFieldDefinition(field));

  const relationsContent = relations.map((field) =>
    prismaRelationFieldDefinition(field),
  );

  return joinLines([
    `model ${modelName} {`,
    alignAndJoinLines(fieldsContent),
    alignAndJoinLines(relationsContent),
    '}',
  ]);
}
