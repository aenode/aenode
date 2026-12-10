import type { ModelField } from '@aenode/schema';
import type { Printer } from '../interfaces/printer.js';
import { type AbstractFieldTypePrinter } from './field-type.js';
import { type AbstractNamePrinter } from './name.js';

export abstract class AbstractFieldPrinter<T extends ModelField = ModelField>
  implements Printer
{
  constructor(
    protected readonly field: Readonly<T>,
    protected readonly namePrinter: AbstractNamePrinter,
    protected readonly typePrinter: AbstractFieldTypePrinter,
  ) {}

  get name(): string {
    return this.namePrinter.print();
  }

  get type(): string {
    return this.typePrinter.print();
  }

  get optionalMarker(): string {
    return this.field.required ? '' : '?';
  }

  print() {
    return `${this.name}${this.optionalMarker}: ${this.type};`;
  }
}



