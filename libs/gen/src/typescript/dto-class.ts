import type { NoneRelationModelField } from '@aenode/schema';
import { joinLines } from '../common/join.js';
import { basicClass } from './class-definition.js';
import { propertyDecoratorOptions } from './property-decorator-options.js';
import { propertyDecorator } from './property-decorator.js';
import { propertyDefinition } from './property-definition.js';

export function dtoClass(
  className: string,
  fields: NoneRelationModelField[],
  extendingClass: string | undefined,
  externalProperties: string | undefined,
): string {
  extendingClass ??= '';
  externalProperties ??= '';

  const properties = fields
    .map((modelField) => {
      return joinLines(
        [
          propertyDecorator(propertyDecoratorOptions(modelField)),
          propertyDefinition(modelField),
        ],
        2,
      );
    })
    .join('\n');

  return basicClass(
    className,
    joinLines([properties, externalProperties]),
    extendingClass,
  );
}
