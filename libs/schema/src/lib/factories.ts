import type {
  ArrayField,
  BooleanField,
  DateField,
  JsonField,
  ModelField,
  NumberField,
  ObjectField,
  StringField,
} from './schema.js';

export const arr = (value: Omit<ArrayField, 'type'>) =>
  ({ ...value, type: 'array' }) satisfies ArrayField;
export const str = (value: Omit<StringField, 'type'>) =>
  ({ ...value, type: 'string' }) satisfies StringField;
export const num = (value: Omit<NumberField, 'type'>) =>
  ({ ...value, type: 'number' }) satisfies NumberField;
export const bool = (value: Omit<BooleanField, 'type'>) =>
  ({ ...value, type: 'boolean' }) satisfies BooleanField;
export const date = (value: Omit<DateField, 'type'>) =>
  ({ ...value, type: 'date' }) satisfies DateField;
export const json = (value: Omit<JsonField, 'type'>) =>
  ({ ...value, type: 'json' }) satisfies JsonField;
export const obj = (value: Omit<ObjectField, 'type'>) =>
  ({ ...value, type: 'object' }) satisfies ObjectField;

export function field(value: ModelField) {
  return { ...value } satisfies ModelField;
}

export function id(): NumberField {
  return {
    type: 'number',
    format: 'positive-integer',
    isId: true,
  } satisfies NumberField;
}

export function createdAt(): DateField {
  return { type: 'date', isCreatedAtField: true } satisfies DateField;
}

export function udpatedAt(): DateField {
  return { type: 'date', isUpdatedAtField: true } satisfies DateField;
}

export function isActive(): BooleanField {
  return {
    type: 'boolean',
    isActiveField: true,
    defaultValue: true,
  } satisfies BooleanField;
}

export function name(field: StringField = {}): StringField {
  return { type: 'string', format: 'name', ...field } satisfies StringField;
}

export function desc(field: StringField = {}): StringField {
  return { type: 'string', maxLength: 400, ...field } satisfies StringField;
}

export function email(field: StringField = {}): StringField {
  return { ...field, type: 'string', format: 'email' } satisfies StringField;
}

export function pass(field: StringField = {}): StringField {
  return { ...field, type: 'string', format: 'password' } satisfies StringField;
}
