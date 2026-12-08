// import type {
//   CommonFieldOptionsSchema,
//   CommonFieldValidationOptionsSchema,
//   CommonUIFieldOptionsSchema,
//   Icon,
//   InputControl,
//   ModelFieldSchema,
//   ModelSchema,
//   StringFieldOptionsSchema,
//   StringFormat,
// } from './schema.js';


// export type CommonFieldOptions = CommonFieldOptionsSchema &
//   CommonUIFieldOptionsSchema &
//   CommonFieldValidationOptionsSchema;

// export class CommonField
//   implements
//     CommonFieldOptionsSchema,
//     CommonUIFieldOptionsSchema,
//     CommonFieldValidationOptionsSchema
// {
//   name?: string;
//   columnName?: string;
//   description?: string;
//   readonly?: boolean;
//   writeonly?: boolean;
//   internal?: boolean;
//   hash?: boolean;
//   encrypt?: boolean;
//   inputControl?: InputControl;
//   prefixText?: string;
//   suffixText?: string;
//   prefixIcon?: Icon;
//   suffixIcon?: Icon;
//   label?: string;
//   hint?: string;
//   uiGroup?: string;
//   index?: number;
//   isArray?: boolean;
//   coerce?: boolean;
//   required?: boolean;
//   validationGroups?: string[];

//   constructor(protected readonly options: CommonFieldOptions) {}
// }

// export class StringField implements StringFieldOptionsSchema {
//   citext?: boolean | undefined;
//   format?: StringFormat | undefined;
//   max?: number | undefined;
//   min?: number | undefined;
//   type?: 'string' | undefined;
//   unique?: boolean | undefined;

//   constructor(protected readonly options: StringFieldOptionsSchema) {}
// }

// export class Model implements ModelSchema {
//   readonly fields?: { [k: string]: ModelFieldSchema } | undefined;
//   readonly name?: string | undefined;
//   readonly indexes?: string[][] | undefined;
//   readonly uniques?: string[][] | undefined;

//   constructor(protected readonly options: ModelSchema) {}
// }

