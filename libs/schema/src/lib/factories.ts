// import type { ModelField, NumberField, StringField } from './schema.js';

// export function text(field: StringField = {}): StringField {
//   return { ...field, type: 'string' };
// }

// export function num(field: NumberField = {}): NumberField {
//   return { ...field, type: 'number' };
// }

// export function id(): NumberField {
//   return num({ format: 'integer', isId: true });
// }

// export function createdAt(): ModelField {
//   return { type: 'date', isCreatedAtField: true } satisfies ModelField;
// }

// export function udpatedAt(): ModelField {
//   return { type: 'date', isUpdatedAtField: true } satisfies ModelField;
// }

// export function isActive(): ModelField {
//   return {
//     type: 'boolean',
//     isActiveField: true,
//     defaultValue: true,
//   } satisfies ModelField;
// }

// export function name(field: StringField = {}): StringField {
//   return { type: 'string', format: 'name', ...field } satisfies ModelField;
// }

// export function email(field: StringField = {}): StringField {
//   return { ...field, type: 'string', format: 'email' } satisfies StringField;
// }

// export function pass(field: StringField = {}): StringField {
//   return { ...field, type: 'string', format: 'password' } satisfies StringField;
// }
