import type { ModelField } from '@aenode/schema';
import { joinLines } from '../common/join.js';
import { __printClassDefinition } from './print-class.js';
import { printPropertyComment } from './print-property-comment.js';
import { printPropertyDecoratorOptions } from './print-property-decorator-options.js';
import { propertyDecorator } from './print-property-decorator.js';
import { printPropertyDefinition } from './print-property-definition.js';

export function printDtoClass(className: string, fields: ModelField[]): string {
  const properties = fields
    .map((field) => {
      return [
        printPropertyComment(...(field.description ?? '')),
        propertyDecorator(printPropertyDecoratorOptions(field)),
        printPropertyDefinition(field),
      ];
    })
    .flat();

  return __printClassDefinition(className, joinLines([...properties], 2));
}
