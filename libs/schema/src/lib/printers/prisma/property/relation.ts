import type { NormalizedRelationOptions } from '../../../generated/schema.js';
import { optionalMarker } from '../common/optional-marker.js';
import { relationType } from '../common/type.js';
import { propertyAnotations } from './property-anotations.js';
import { relationReferenceAnotations } from './relation-reference-anotations.js';

export function targetRelationReference(
  modelName: string,
  options: NormalizedRelationOptions,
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
  options: NormalizedRelationOptions,
  anotations: string,
) {
  if (options.type === 'relation') {
    return options.fields.map((name) => {
      return [`${name} Int${optionalMarker(options)}`, anotations]
        .filter(Boolean)
        .join(' ');
    });
  }

  return '';
}

export function __relation(
  options: NormalizedRelationOptions,
  referenceAnotations: string,
  fieldAnotations: string,
): string {
  return [
    relationReference(options, referenceAnotations),
    relationFields(options, fieldAnotations),
  ]
    .filter(Boolean)
    .join('\n');
}

export function relation(options: NormalizedRelationOptions) {
  const referenceAnotations = relationReferenceAnotations(options);
  const fieldAnotations = propertyAnotations(options);

  return __relation(options, referenceAnotations, fieldAnotations);
}
