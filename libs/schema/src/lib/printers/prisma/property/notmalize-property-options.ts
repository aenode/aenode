import { names } from '@aenode/names';
import type {
  NormalizedPropertyOptions,
  PropertyOptions,
} from '@aenode/schema';

export function normalizePropertyOptions(
  propertyName: string,
  options: PropertyOptions,
): NormalizedPropertyOptions {
  const { camel: name, kebab: columnName } = names(propertyName);
  return { ...options, name, columnName };
}
