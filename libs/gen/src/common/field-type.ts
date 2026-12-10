import type { ModelField } from '@aenode/schema';
import type { Printer } from '../interfaces/printer.js';

export abstract class AbstractFieldTypePrinter implements Printer {
  constructor(protected readonly field: Readonly<ModelField>) {}

  get arrayMark(): string {
    throw new Error('Not Implemented');
  }
  get itemType(): string {
    throw new Error('Not Implemented');
  }
  print(): string {
    throw new Error('Not Implemented');
  }
}

export class BaseFieldTypePrinter extends AbstractFieldTypePrinter {
  override get arrayMark(): string {
    return this.field.isArray ? '[]' : '';
  }

  override get itemType(): string {
    return this.field.type;
  }

  override print(): string {
    return `${this.itemType}${this.arrayMark}`;
  }
}
