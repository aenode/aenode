import type { NoneRelationModelField } from '@aenode/schema';
import { propertyScalarBoxType } from './property-type.js';

export function propertyDecoratorOptions(
  field: NoneRelationModelField,
): string {
  const options = new Set<string>();

  const add = (option: string) => {
    options.add(option);
  };
  const addIfDefined = (key: keyof NoneRelationModelField, option: string) => {
    if (field[key] !== undefined) {
      add(option);
    }
  };

  const addIfTrue = (key: keyof NoneRelationModelField, option: string) => {
    if (field[key] === true) {
      add(option);
    }
  };

  const addIfEqual = <K extends keyof NoneRelationModelField>(
    key: K,
    value: NoneRelationModelField[K],
    option: string,
  ) => {
    if (field[key] === value) {
      add(option);
    }
  };

  addIfTrue('isArray', `type: ${propertyScalarBoxType(field)}`);
  addIfTrue('required', 'required: true');

  addIfEqual('type', 'json', `format: 'json'`);
  addIfTrue('citext', 'citext: true');

  addIfDefined('minLength', `minLength: ${field.minLength}`);
  addIfDefined('maxLength', `maxLength: ${field.maxLength}`);
  addIfDefined('min', `min: ${field.min}`);
  addIfDefined('max', `max: ${field.max}`);
  addIfDefined('minItems', `minItems: ${field.min}`);
  addIfDefined('maxItems', `maxItems: ${field.max}`);
  addIfDefined('format', `format: '${field.format}'`);

  addIfDefined('enumName', `enum: ${field.enumName}`);

  if (field.type === 'string') {
    addIfDefined('defaultValue', `defaultValue: '${field.defaultValue}'`);
  } else if (field.type === 'number' || field.type === 'boolean') {
    addIfDefined('defaultValue', `defaultValue: ${field.defaultValue}`);
  }

  const optionsAsString = [...options].join(', ');

  if (optionsAsString) {
    return `{ ${optionsAsString} }`;
  }

  return '';
}
