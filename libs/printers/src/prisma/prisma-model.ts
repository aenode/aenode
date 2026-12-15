import type { Model, ModelField, NoneRelationModelField } from '@aenode/schema';
import { alignAndJoinLines, joinLines } from '../common/join.js';
import { prismaFieldDefinition } from './prisma-field-definition.js';
import {
  prismaRelationFieldOptions,
} from './prisma-relation-field-options.js';
import {
  prismaRelationFieldDefinition,
  prismaRelationFieldModelDefinition,
} from './prisma-relation-field.definition.js';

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
    (e) => e.type === 'relation' && e.isReference !== true,
  ) as (ModelField & { type: 'relation' })[];

  const relationReferenceFields = fields.filter(
    (e) => e.type === 'relation' && e.isReference === true,
  ) as (ModelField & { type: 'relation' })[];

  const ownFieldsContent = ownFields.map((field) =>
    prismaFieldDefinition(field),
  );

  const relationModelFieldsContent = relationFields.map((field) =>
    prismaRelationFieldModelDefinition(
      field,
      prismaRelationFieldOptions(field),
    ),
  );

  const relationFieldsContent = relationReferenceFields.map((field) =>
    prismaRelationFieldDefinition(field),
  );

  return joinLines([
    `model ${modelName} {`,
    alignAndJoinLines(ownFieldsContent),
    alignAndJoinLines(relationModelFieldsContent),
    alignAndJoinLines(relationFieldsContent),
    '}',
  ]);
}
