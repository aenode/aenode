import { names } from '@aenode/names';
import type {
    EnumModel,
    Model,
    NormalizedEnumModel,
    NormalizedModel,
    NormalizedObjectModel,
    ObjectModel,
} from '@aenode/schema';
import {
    normalizePropertyOptions,
    normalizeRelationOptions,
} from '../property/normalize.js';

export function normalizeEnumModel(
  modelName: string,
  model: EnumModel,
): NormalizedEnumModel {
  const { pascal: __ModelName } = names(model.name ?? modelName);

  const values = model.values.map((e) => names(e).constant);
  return {
    name: __ModelName,
    values,
  };
}

export function normalizeObjectModel(
  modelName: string,
  model: ObjectModel,
): NormalizedObjectModel {
  const { pascal: __ModelName } = names(model.name ?? modelName);

  return {
    ...model,
    name: __ModelName,
    __properties: Object.entries(model.properties ?? {}).map(([key, value]) =>
      normalizePropertyOptions(key, value),
    ),
  };
}

export function normalizeModel(
  modelName: string,
  model: Model,
): NormalizedModel {
  const { pascal: __ModelName, snake: __table_name } = names(
    model.name ?? modelName,
  );
  const nModel: NormalizedModel = {
    ...model,
    name: __ModelName,
    tableName: __table_name,
    properties: model.properties,
    relations: model.relations,

    __properties: Object.entries(model.properties ?? {}).map(([key, value]) => {
      return normalizePropertyOptions(key, value);
    }),
    __relations: Object.entries(model.relations ?? {}).map(([key, value]) =>
      normalizeRelationOptions(key, value),
    ),
  };

  return nModel;
}
