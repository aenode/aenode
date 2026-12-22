import type { NormalizedRelationOptions } from '@aenode/schema';
import { optionalMarker } from '../common/optional-marker.js';
import { relationType } from '../common/type.js';
import { propertyAnotations, relationAnotations } from './annotations.js';
import { toPropertyOptions } from './normalize.js';

export function targetRelationReference(
  modelName: string,
  options: NormalizedRelationOptions & { type: 'reference' },
) {
  const arrayMarker = options.unique ? '[]' : '';
  const optionalMarker = arrayMarker ? '' : '?';

  return [
    options.relationName,
    [modelName, arrayMarker, optionalMarker].join(''),
    `@relation("${options.relationName}")`,
  ].join(' ');
}

export function relationReference(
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

export function relationFields(
  options: NormalizedRelationOptions & { type: 'relation' },
  anotations: string,
) {
  return options.fields.map((name) => {
    return [`${name} Int${optionalMarker(options)}`, anotations]
      .filter(Boolean)
      .join(' ');
  });
}

export function relation(
  options: NormalizedRelationOptions & { type: 'relation' },
) {
  const relationOptions = relationAnotations(options);
  const propertyOptions = propertyAnotations(toPropertyOptions(options));

  [
    relationReference(options, relationOptions),
    relationFields(options, propertyOptions),
  ]
    .filter(Boolean)
    .join('\n');
}
