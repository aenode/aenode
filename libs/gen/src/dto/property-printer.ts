import type { ModelField } from '@aenode/schema';
import type { Printer } from '../interfaces/printer.js';
import type { PropertyTypeResolver } from './property-type-resolver.js';

export class PropertyPrinter implements Printer {
  constructor(
    protected readonly modelField: ModelField,
    protected readonly typeResolver: PropertyTypeResolver,
  ) {}

  print() {
    return '';
  }
}
