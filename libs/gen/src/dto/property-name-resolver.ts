import type { ModelField } from '@aenode/schema';
import type { Printer } from '../interfaces/printer.js';

export class PropertyNameResolver implements Printer {
  constructor(protected readonly modelField: ModelField) {}

  print(): string {
    return '';
  }
}
