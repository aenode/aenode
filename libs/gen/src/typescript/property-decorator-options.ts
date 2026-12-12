import type { NoneRelationModelField } from '@aenode/schema';

export function propertyDecoratorOptions(
  field: NoneRelationModelField,
): string {
  const options = new Set<string>();

  const add = (key: keyof NoneRelationModelField, option: string) => {
    if (field[key] !== undefined) {
      options.add(option);
    }
  };

  add('required', 'required: true');
  add('citext', 'citext: true');
  add('minLength', `minLength: ${field.minLength}`);
  add('maxLength', `maxLength: ${field.maxLength}`);
  add('min', `min: ${field.min}`);
  add('max', `max: ${field.max}`);
  add('format', `format: ${field.format}`);
  add('', `format: ${field.format}`);

  return `{${[...options].join(',')}}`;
}
