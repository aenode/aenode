import type { ModelField, ModelSchema, Project } from '@aenode/schema';
import type { Type } from '../helpers/type.js';
import type { Printer } from '../interfaces/printer.js';
import type { AbstractFieldPrinter } from './field.js';
import type { AbstractNamePrinter } from './name.js';

export abstract class AbstractModelPrinter implements Printer {
  constructor(
    protected readonly project: Project,
    protected readonly model: ModelSchema,
    protected readonly namePrinter: AbstractNamePrinter,
    protected readonly fieldPrinterClass: Type<AbstractFieldPrinter>,
    protected readonly relationFieldPrinterClass: Type<AbstractFieldPrinter>,
  ) {}

  get name(): string {
    return this.namePrinter.name;
  }

  private get __fields(): ModelField[] {
    return Object.entries(this.model.fields ?? {}).map(([key, value]) => {
      return {
        name: value.name ?? key,
        modelName: value.name ?? key,
        ...value,
      } as ModelField;
    });
  }

  get modelFields(): ModelField[] {
    return this.__fields.filter((e) => e.type !== 'relation');
  }

  get modelRelations(): ModelField[] {
    return this.__fields.filter((e) => e.type === 'relation');
  }

  abstract get definition(): string;

  get fields() {
    return this.modelFields
      .map((e) => new this.fieldPrinterClass(e).print())
      .join('\n');
  }

  get relations() {
    return this.modelFields
      .map((e) => new this.relationFieldPrinterClass(e).print())
      .join('\n');
  }

  abstract print(): string;
}
