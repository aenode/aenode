import type { ModelField } from '@aenode/schema';
import { AbstractFieldPrinter } from '../common/field.js';
import { join } from '../helpers/join.js';
import { PrismaFieldTypePrinter } from './field-type.js';
import { PrismaFieldNamePrinter } from './name.js';

export class PrismaFieldPrinter extends AbstractFieldPrinter {
  constructor(field: ModelField) {
    super(
      field,
      new PrismaFieldNamePrinter(field),
      new PrismaFieldTypePrinter(field),
    );
    if (field.type === 'relation') {
      throw new Error('User PrismaRelationFieldPrinter class instead!');
    }
  }

  override get optionalMarker(): string {
    if (this.field.isArray) {
      return '';
    }
    return super.optionalMarker;
  }

  get unique(): string {
    return this.field.unique ? '@unique' : '';
  }

  get defaultValue(): string {
    const __defaultValue =
      this.field.type === 'string'
        ? `"${this.field.defaultValue}"`
        : this.field.defaultValue;

    if (this.field.defaultValue !== undefined) {
      return `@default(${__defaultValue})`;
    }
    return '';
  }

  get tableName(): string {
    return `@map(${this.namePrinter.names.snake})`;
  }

  override print(): string {
    return join(
      ' ',
      this.name,
      join('', this.type, this.optionalMarker),
      this.unique,
      this.defaultValue,
      this.tableName,
    );
  }
}
