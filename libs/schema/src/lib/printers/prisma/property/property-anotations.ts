import { codify } from '@aenode/codify';

/**
 * Add prisma property anotations
 *
 * @param options
 * @returns
 */
export function propertyAnotations<
  T extends {
    name: string;
    columnName?: string;
    unique?: boolean;
    default?: unknown;
    isArray?: boolean;
  },
>(options: T): string {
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
