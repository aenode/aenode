import { joinLines, joinWords } from '../common/join.js';

export type DtoNameSuffix = 'CreateDto' | 'UpdateDto' | 'ReadDto';

export function classDefinition(
  className: string,
  extendingDto?: string,
): string {
  const extendingDef = extendingDto ? ` extends ${extendingDto}` : '';
  return `export class ${className}${extendingDef}`;
}

export function classPropertyDefinition(
  name: string,
  type: string,
  required: boolean | undefined,
) {
  return `${name}${required ? '' : '?'}: ${type};`;
}

export function classPropertyDecorator(name: string, options: string) {
  return `@${name}(${options})`;
}

export function basicClass(
  className: string,
  properties: string,
  extendingClass: string | undefined,
) {
  return joinLines([
    joinWords(
      classDefinition(className, extendingClass),
      extendingClass ?? '',
      '{',
    ),
    properties,
    '}',
  ]);
}
