import type { ModelField } from '@aenode/schema';
import { printPropertyScalarBoxType } from './print-property-type.js';

export function printPropertyDecoratorOptions(
  field: ModelField,
): string {
  const options = new Set<string>();

  const add = (option: string) => {
    options.add(option);
  };
  const addIfDefined = (key: keyof ModelField, option: string) => {
    if (field[key] !== undefined) {
      add(option);
    }
  };

  const addIfTrue = (key: keyof ModelField, option: string) => {
    if (field[key] === true) {
      add(option);
    }
  };

  const addIfEqual = <K extends keyof ModelField>(
    key: K,
    value: ModelField[K],
    option: string,
  ) => {
    if (field[key] === value) {
      add(option);
    }
  };

  addIfTrue('isArray', `type: ${printPropertyScalarBoxType(field)}`);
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
