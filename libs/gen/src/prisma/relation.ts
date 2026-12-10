import { names, type Names } from '@aenode/names';
import type { ModelField, Project } from '@aenode/schema';
import { AbstractFieldPrinter } from '../common/field.js';
import { FieldNamePrinter } from '../common/name.js';
import { join } from '../helpers/join.js';
import type { Printer } from '../interfaces/printer.js';
import {
  PrismaFieldTypePrinter,
  PrismaRelationFieldTypePrinter,
} from './field-type.js';

export class PrismaRelationFieldModelPrinter
  extends AbstractFieldPrinter<ModelField & { type: 'relation' }>
  implements Printer
{
  constructor(field: ModelField & { type: 'relation' }) {
    super(
      field,
      new FieldNamePrinter(field),
      new PrismaRelationFieldTypePrinter(field),
    );
  }

  get relationName() {
    return this.field.relationName ?? '';
  }

  get fields(): string {
    if (this.field.fields && this.field.fields.length > 0) {
      return `fields: [${this.field.fields.map((e) => `${e}`).join(',')}]`;
    }
    return `fields: [${names(this.field.modelName + '-id').camel}]`;
  }

  get references(): string {
    if (this.field.references && this.field.references.length > 0) {
      return `references: [${this.field.references.join(',')}]`;
    }
    return `references: [id]`;
  }

  get onDelete() {
    if (this.field.onDelete) {
      return `onDelete: ${this.field.onDelete}`;
    }
    return '';
  }

  get onUpdate() {
    if (this.field.onUpdate) {
      return `onUpdate: ${this.field.onUpdate}`;
    }
    return '';
  }

  get relationOptions() {
    if (this.field.isArray) {
      return '';
    }
    const options = join(
      ', ',
      this.relationName,
      this.fields,
      this.references,
      this.onUpdate,
      this.onDelete,
    );

    if (options) {
      return `@relation(${options})`;
    }
    return '';
  }

  override get optionalMarker(): string {
    if (this.field.isArray) {
      return '';
    }
    return this.field.required ? '' : '?';
  }
  override print(): string {
    return join(
      ' ',
      this.name,
      join('', this.type, this.optionalMarker),
      this.relationOptions,
    );
  }
}

export class PrismaRelationFieldFieldsPrinter implements Printer {
  constructor(
    protected readonly project: Project,
    protected readonly field: ModelField & { type: 'relation' },
  ) {}

  get fieldNames() {
    if (this.field.fields && this.field.fields.length > 0) {
      return this.field.fields.map((e) => names(e));
    }
    return [names(this.field.modelName + '-id')];
  }

  get optionalMarker(): string {
    if (this.field.isArray) {
      return '';
    }
    return this.field.required ? '' : '?';
  }

  get unique(): string {
    return this.field.unique ? '@unique' : '';
  }

  protected fieldType(fieldName: string) {
    const model = this.project.models?.[this.field.modelName];

    if (!model) {
      throw new Error(`Model not found, ${this.field.modelName}`);
    }

    const field = model.fields?.[fieldName];

    if (!field) {
      throw new Error(`Field not found, ${fieldName}`);
    }

    const modelField: ModelField = { ...field, name: fieldName } as ModelField;

    return new PrismaFieldTypePrinter(modelField).itemType;
  }

  relationOptions(fieldNames: Names) {
    return join(' ', this.unique, `@map(${fieldNames.snake})`);
  }

  print(): string {
    return this.fieldNames
      .map((e) => {
        return `${e.camel} ${this.fieldType(e.camel)}${this.optionalMarker} ${this.relationOptions(e)} `;
      })
      .join('\n');
  }
}
