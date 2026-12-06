import { names } from '@aenode/names';
import { createdAt, desc, id, isActive, name, udpatedAt } from './factories.js';
import type { Model, RelationField } from './schema.js';

export type RequiredPick<T, K extends keyof T> = Required<Pick<T, K>> & T;

/** Fields that `model()` always injects (and that override user-defined ones). */
type SystemFields = {
  id: ReturnType<typeof id>;
  createdAt: ReturnType<typeof createdAt>;
  udpatedAt: ReturnType<typeof udpatedAt>;
  isActive: ReturnType<typeof isActive>;
};

/** The resulting model type: user fields + system fields, with normalized optionals. */
export type DefinedModel<M extends Model> = Omit<
  M,
  'fields' | 'relations' | 'uniques' | 'indexes'
> & {
  fields: Omit<M['fields'], keyof SystemFields> & SystemFields;
  relations: M extends { relations: infer R } ? NonNullable<R> : object;
  uniques: M extends { uniques: infer U } ? NonNullable<U> : [];
  indexes: M extends { indexes: infer I } ? NonNullable<I> : [];
};

export function model<M extends Model>(definition: M): DefinedModel<M> {
  return {
    name: definition.name,
    fields: {
      ...definition.fields,
      id: id(),
      createdAt: createdAt(),
      udpatedAt: udpatedAt(),
      isActive: isActive(),
    },
    relations: { ...definition.relations },
    uniques: [...(definition.uniques ?? [])],
    indexes: [...(definition.indexes ?? [])],
  } as unknown as DefinedModel<M>;
}

/**
 * Crate a model with unique name and description fields
 *
 * @param value
 * @returns
 */
export function modelWithName<M extends Model>(value?: M): DefinedModel<M> {
  return model<Model>({
    fields: {
      ...value?.fields,
      name: name({ unique: true, required: true }),
      description: desc(),
    },
  }) as unknown as DefinedModel<M>;
}

export function childRelationField(
  modelName: string,
): RequiredPick<RelationField, 'name' | 'target' | 'columnName'> {
  const modelNames = names(modelName);

  const idNames = names(`${modelNames.camel}Id`);

  return {
    target: modelNames.pascal,
    name: idNames.camel,
    columnName: idNames.snake,
    fields: [idNames.camel],
    references: ['id'],
    onDelete: 'SetNull',
    onUpdate: 'Cascade',
    required: false,
  } satisfies RelationField;
}

export function parentRelationField(
  modelName: string,
): RequiredPick<RelationField, 'name' | 'target' | 'columnName'> {
  const modelNames = names(modelName);

  const idNames = names(`${modelNames.camel}Id`);

  return {
    target: modelNames.pascal,
    fields: [idNames.camel],
    references: ['id'],
    onDelete: 'Cascade',
    onUpdate: 'Cascade',

    name: idNames.camel,
    columnName: idNames.snake,
    required: true,
  } satisfies RelationField;
}

export function junctionRelationField(modelName: string) {
  const modelNames = names(modelName);

  const fieldNames = names(`${modelNames.camel}Id`);

  return {
    name: fieldNames.camel,
    columnName: fieldNames.snake,
    target: modelNames.pascal,
    fields: [fieldNames.camel],
    references: ['id'],
    onDelete: 'Cascade',
    onUpdate: 'Cascade',
    required: true,
  } satisfies RequiredPick<RelationField, 'name' | 'columnName'>;
}

export type JunctionRelations<A extends string, B extends string> = {
  [K in Uncapitalize<A>]: RelationField;
} & {
  [K in Uncapitalize<B>]: RelationField;
};

export type JunctionModel<A extends string, B extends string> = DefinedModel<
  Model & {
    name: `${A}${B}`;
    relations: JunctionRelations<A, B>;
  }
>;

export function junctionModel<const A extends string, const B extends string>(
  a: A,
  b: B,
): JunctionModel<A, B> {
  // Uncapitalize<A> matches names(a).camel for PascalCase inputs like "BlogPost".
  const keyA = names(a).camel as Uncapitalize<A>;
  const keyB = names(b).camel as Uncapitalize<B>;

  const relations = {
    [keyA]: junctionRelationField(a),
    [keyB]: junctionRelationField(b),
  } as JunctionRelations<A, B>;

  return model({
    name: `${a}${b}` as const,
    relations,
    uniques: [keyA, keyB], // composite unique: one row per pair
    indexes: [keyB], // the unique already covers keyA as a prefix
  }) as unknown as JunctionModel<A, B>;
}
