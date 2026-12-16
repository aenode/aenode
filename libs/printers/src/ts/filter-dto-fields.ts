import { names } from '@aenode/names';
import type { Model, ModelField } from '@aenode/schema';
import { isInputField } from '../common/is-input-field.js';

export function filterCreateDtoFields(model: Model): ModelField[] {
  const inputFields = Object.values(model.fields ?? {}).filter((field) =>
    isInputField(field as ModelField),
  ) as ModelField[];

  const relationInputFields = Object.values(model.relations ?? {})
    .filter((e) => isInputField(e))

    .map((e) => {
      const { camel: fieldName } = names(e.name + '_id');
      return {
        ...e,
        name: fieldName,
        type: 'number',
        format: 'integer',
        required: e.required,
      } as ModelField;
    });

  return [...inputFields, ...relationInputFields];
}
