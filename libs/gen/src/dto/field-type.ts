import { BaseFieldTypePrinter } from '../common/field-type.js';

/**
 * Resolve typescript property type from model field type
 */
export class FieldTypePrinter extends BaseFieldTypePrinter {
  override get itemType() {
    switch (this.field.type) {
      case 'string':
      case 'number':
      case 'boolean': {
        return this.field.type;
      }
      case 'date': {
        return 'Date';
      }
      case 'json': {
        return 'string';
      }
      case 'buffer': {
        return 'Buffer';
      }
      case 'relation': {
        throw new Error('Relation field is not allowed here');
      }
    }
  }
}
