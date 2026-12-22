import { names } from '@aenode/names';
import type { NormalizedRelationOptions } from '@aenode/schema';
import { optionalMarker } from '../common/optional-marker.js';
import { relationType } from '../common/type.js';
import { propertyAnotations, relationAnotations } from './annotations.js';
import { toPropertyOptions } from './normalize.js';

export function relationReference(
  options: NormalizedRelationOptions & { type: 'reference' },
): string {
  const arrayMarker = options.unique ? '[]' : '';
  const optionalMarker = arrayMarker ? '' : '?';

  return [
    options.name,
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
