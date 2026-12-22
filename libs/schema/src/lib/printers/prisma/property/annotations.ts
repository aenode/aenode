import { codify } from '@aenode/codify';
import type {
  NormalizedPropertyOptions,
  NormalizedRelationOptions,
} from '@aenode/schema';

/**
 * Add prisma property anotations
 *
 * @param options
 * @returns
 */
export function propertyAnotations(options: NormalizedPropertyOptions): string {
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

export function relationAnotations(
  options: NormalizedRelationOptions & { type: 'relation' },
): string {
  return [
    `@relation(`,
    [
      `"${options.relationName}"`,
      `fields: [${options.fields}]`,
      `references: [${options.references}]`,
      `onDelete: [${options.onDelete ?? 'Set Null'}]`,
    ].join(', '),
    ')',
  ].join('');
}
