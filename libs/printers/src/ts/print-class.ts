import { joinLines } from '../common/join.js';

export type DtoNameSuffix = 'CreateDto' | 'UpdateDto' | 'ReadDto';

export function __printPropertyDefinition(
  name: string,
  type: string,
  required: boolean | undefined,
) {
  return `${name}${required ? '' : '?'}: ${type};`;
}

export function __printDecoratorDefinition(name: string, options: string) {
  return `@${name}(${options})`;
}

export function __printClassDefinition(className: string, properties: string) {
  return joinLines([`export class ${className} {`, properties, '}']);
}
