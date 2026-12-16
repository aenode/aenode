import type { Model } from '@aenode/schema';

export function normalizeModel(modelName: string, model: Model): Model {
  model.name = modelName;

  const requriedFields = new Set(model.requried ?? []);

  const fieldMap = Object.entries(model.fields ?? {});
  const relationMap = Object.entries(model.relations ?? {});

  for (const [key, value] of fieldMap) {
    value.name ??= key;
    if (requriedFields.has(value.name)) {
      value.required = true;
    }
  }

  for (const [key, value] of relationMap) {
    value.name ??= key;

    if (requriedFields.has(value.name)) {
      value.required = true;
    }
  }
  return model;
}
