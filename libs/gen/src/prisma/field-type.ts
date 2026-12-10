import { names } from '@aenode/names';
import { BaseFieldTypePrinter } from '../common/field-type.js';

/**
 * Resolve prisma model field type from model field options
 */
export class PrismaFieldTypePrinter extends BaseFieldTypePrinter {
  override get itemType() {
    switch (this.field.type) {
      case 'string': {
        return 'String';
      }
      case 'number': {
        if (this.field.format && /integer/.test(this.field.format)) {
          return 'Int';
        }
        return 'Decimal';
      }
      case 'boolean': {
        return 'Boolean';
      }
      case 'date': {
        return 'DateTime';
      }
      case 'json': {
        return 'Json';
      }
      case 'buffer': {
        return 'Byte';
      }
      case 'relation': {
        return `${this.field.modelName}`;
      }
      default: {
        throw new Error(`Invalid field type`, { cause: this.field });
      }
    }
  }
}

export class PrismaRelationFieldTypePrinter extends BaseFieldTypePrinter {
  override get itemType(): string {
    if (this.field.type !== 'relation') {
      throw new Error('This is for relation fields');
    }

    return names(this.field.modelName).pascal;
  }
}
