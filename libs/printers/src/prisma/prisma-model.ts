import type { Model, ModelField, NoneRelationModelField } from '@aenode/schema';
import { alignAndJoinLines, joinLines } from '../common/join.js';
import { prismaFieldDefinition } from './prisma-field-definition.js';
import { prismaRelationFieldDefinition } from './prisma-relation-field.definition.js';

export function prismaModel(modelName: string, model: Model) {
  const fields = Object.entries(model.fields ?? {}).map(([key, value]) => {
    return {
      name: key,
      ...value,
    };
  });

  const ownFields = fields.filter(
    (e) => e.type !== 'relation',
  ) as NoneRelationModelField[];

  const relationFields = fields.filter(
    (e) => e.type === 'relation',
  ) as (ModelField & { type: 'relation' })[];

  const printedOwnFields = ownFields.map((field) =>
    prismaFieldDefinition(field),
  );

  const printedRelationFields = relationFields.map((field) =>
    prismaRelationFieldDefinition(field),
  );

  return joinLines([
    `model ${modelName} {`,
    alignAndJoinLines(printedOwnFields),
    alignAndJoinLines(printedRelationFields),
    '}',
  ]);
}
