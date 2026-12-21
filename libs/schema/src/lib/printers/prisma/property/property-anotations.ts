import { codify } from '@aenode/codify';
import { names } from '@aenode/names';
import type { NormalizedPropertyOptions } from '@aenode/schema';

/**
 * Add prisma property anotations
 *
 * @param options
 * @returns
 */
export function propertyAnotations(options: NormalizedPropertyOptions): string {
  names(options.name);

  const __unique = options.unique ? '@unique' : '';
  const __map =
    options.name !== options.columnName ? `@map("${options.columnName}")` : '';

  const defaultValue = () =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    options.isArray ? options.default : (options.default as any[])?.[0];

  const __default = options.default
    ? `@default(${codify(defaultValue())})`
    : '';

  return [__unique, __default, __map]
    .map((e) => e.trim())
    .filter(Boolean)
    .join(' ');
}
