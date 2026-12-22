import { names } from '@aenode/names';
import type {
  EnumModel,
  Model,
  NormalizedEnumModel,
  NormalizedModel,
  NormalizedObjectModel,
  NormalizedRelationOptions,
  ObjectModel,
} from '../../generated/schema.js';
import {
  normalizePropertyOptions,
  normalizeRelationOptions,
} from './normalize-property.js';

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
    tableName: `${__table_name}s`,
    properties: model.properties,
    relations: model.relations,

    __properties: Object.entries(model.properties ?? {}).map(([key, value]) => {
      return normalizePropertyOptions(key, value);
    }),
    __relations: Object.entries(model.relations ?? {}).map(([key, value]) => {
      if (value.type === 'reference') {
        return value as NormalizedRelationOptions;
      }

      return normalizeRelationOptions(__ModelName, key, value);
    }),
  };

  return nModel;
}

export function normalizeModels(models: NormalizedModel[]): NormalizedModel[] {
  for (const m of models) {
    if (m.__relations) {
      for (const r of m.__relations) {
        const targetModel = models.find((e) => e.name === r.model);

        if (r.type === 'relation') {
          if (!targetModel) {
            throw new Error(`Model not found, ${r.model}`);
          }

          targetModel.__relations ??= [];

          targetModel.__relations.push({
            type: 'reference',
            name: names(m.name).camel,
            model: m.name,
            relationName: r.relationName,
            isArray: r.unique ? false : true,
          } as NormalizedRelationOptions & { type: 'reference' });
        }
      }
    }
  }
  return models;
}
