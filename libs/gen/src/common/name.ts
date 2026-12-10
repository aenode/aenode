import type { Names } from '@aenode/names';
import { names } from '@aenode/names';
import type { Printer } from '../interfaces/printer.js';

export class AbstractNamePrinter implements Printer {
  private readonly __names: Readonly<Names>;

  constructor(protected readonly modelField: Readonly<{ name: string }>) {
    this.__names = names(modelField.name);
  }

  get names() {
    return this.__names;
  }

  get prefix() {
    return '';
  }

  get suffix() {
    return '';
  }

  get name() {
    if (this.prefix) {
      return this.names.pascal;
    }
    return this.names.camel;
  }

  print(): string {
    return `${this.prefix}${this.name}${this.suffix}`;
  }
}

export class FieldNamePrinter extends AbstractNamePrinter {}

export class ModelNamePrinter extends AbstractNamePrinter {
  override get name(): string {
    return this.names.pascal;
  }
}
