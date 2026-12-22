import { names } from '@aenode/names';
import type { NormalizedRelationOptions } from '@aenode/schema';
import { toPropertyOptions } from '../../common/index.js';
import { optionalMarker, relationType } from '../common/index.js';
import { propertyAnotations, relationAnotations } from './annotations.js';

export function relationReference(
  options: NormalizedRelationOptions & { type: 'reference' },
): string {
  const isArray = options.isArray;
  const arrayMarker = isArray ? '[]' : '';
  const optionalMarker = isArray ? '' : '?';

  const propertyName = options.name + (isArray ? 's' : '');
  return [
    propertyName,
    [options.model, arrayMarker, optionalMarker].join(''),
    `@relation("${options.relationName}")`,
  ].join(' ');
}

function __relationReference(
  options: NormalizedRelationOptions,
  anotations: string,
) {
  return [
    options.name,
    [relationType(options), optionalMarker(options)].join(''),
    anotations,
  ]
    .filter(Boolean)
    .join(' ');
}

function __relationFields(
  options: NormalizedRelationOptions & { type: 'relation' },
) {
  return options.fields.map((fieldName) => {
    const { camel: name, snake: columnName } = names(fieldName);
    const anotations = propertyAnotations(
      toPropertyOptions({ ...options, name, columnName }),
    );
    return [`${fieldName} Int${optionalMarker(options)}`, anotations]
      .filter(Boolean)
      .join(' ');
  });
}

export function relation(
  options: NormalizedRelationOptions & { type: 'relation' },
): string {
  const relationOptions = relationAnotations(options);

  return [
    __relationReference(options, relationOptions),
    __relationFields(options),
  ]
    .filter(Boolean)
    .join('\n');
}
