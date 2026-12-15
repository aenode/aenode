import { codify } from '@aenode/codify';
import type { Model, ModelField, RelationField } from '@aenode/schema';
import { alignAndJoinLines, joinLines } from '../common/join.js';
import { prismaFieldDefinition } from './prisma-field-definition.js';
import { prismaRelationFieldDefinition } from './prisma-relation-field.definition.js';

export function prismaModel(model: Model, references: string) {
  const { name: modelName } = model;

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

  const uniques =
    model.uniques?.map((e) => {
      return e ? `@@unique(${codify(e)})` : '';
    }) ?? [];

  const indexes =
    model.indexes?.map((e) => {
      return e ? `@@index(${codify(e)})` : '';
    }) ?? [];

  return joinLines([
    `model ${modelName} {`,
    alignAndJoinLines([
      `id Int @id @default(autoincrement())`,
      `///`,
      `createdAt DateTime @default(now()) @map("created_at")`,
      `updatedAt DateTime @updatedAt @map("updated_at")`,
      `isActive  Boolean  @default(true) @map("is_active")`,
    ]),
    `///`,
    `///`,

    alignAndJoinLines(fieldsContent),
    `///`,
    `///`,
    alignAndJoinLines(relationsContent),

    '///',
    '///',
    references,
    '///',
    '///',
    joinLines(uniques),
    joinLines(indexes),
    '}',
  ]);
}
