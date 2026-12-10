import { names } from '@aenode/names';
import type { ModelField, Project } from '@aenode/schema';
import { join } from 'node:path';
import type { Printer } from '../interfaces/printer.js';

export class PrismaRelationFieldPrinter implements Printer {
  constructor(
    protected readonly project: Project,
    protected readonly field: ModelField & { type: 'relation' },
  ) {}

  get arrayMarker() {
    return this.field.isArray ? '[]' : '';
  }

  get type() {
    return `${this.field.modelName}${this.arrayMarker}`;
  }

  get relationName() {
    return this.field.relationName ?? '';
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
