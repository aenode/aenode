import type { ModelField } from '@aenode/schema';
import { AbstractFieldPrinter } from '../common/field.js';
import { FieldNamePrinter } from '../common/name.js';
import { FieldTypePrinter } from './field-type.js';

/**
 * Print typescript field property definition
 */
export class FieldPrinter extends AbstractFieldPrinter {
  constructor(field: ModelField) {
    super(field, new FieldNamePrinter(field), new FieldTypePrinter(field));
  }
}
