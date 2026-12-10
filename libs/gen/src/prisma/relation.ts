import { names, type Names } from '@aenode/names';
import type { ModelField, Project } from '@aenode/schema';
import { join } from '../helpers/join.js';
import type { Printer } from '../interfaces/printer.js';
import { PrismaFieldTypePrinter } from './field-type.js';

export class PrismaRelationFieldModelPrinter implements Printer {
  constructor(protected readonly field: ModelField & { type: 'relation' }) {}

  get arrayMarker() {
    return this.field.isArray ? '[]' : '';
  }

  get type() {
    return `${this.field.modelName}${this.arrayMarker}`;
  }

  get relationName() {
    return this.field.relationName ?? '';
  }

  get optionalMark() {
    return this.field.required ? '' : '?';
  }

  get fields(): string {
    if (this.field.fields && this.field.fields.length > 0) {
      return `fields: [${this.field.fields.map((e) => `"${e}"`).join(',')}]`;
    }
    return `fields: ["${names(this.field.modelName + '-id').camel}"]`;
  }

  get references(): string {
    if (this.field.fields && this.field.fields.length > 0) {
      return `references: [${this.field.fields.join(',')}]`;
    }
    return `references: [id]`;
  }

  get name() {
    return names(this.field.name).camel;
  }

  get onDelete() {
    return this.field.onDelete ?? '';
  }

  get onUpdate() {
    return this.field.onUpdate ?? '';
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
  print(): string {
    return join(' ', this.name, this.type, this.relationOptions);
  }
}

export class PrismaRelationFieldPrinter implements Printer {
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
    return this.field.required ? '' : '?';
  }

  get unique(): string {
    return this.field.unique ? '@unique' : '';
  }

  fieldType(fieldName: string) {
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
