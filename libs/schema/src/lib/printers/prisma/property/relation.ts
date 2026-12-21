import type { NormalizedRelationOptions } from '../../../generated/schema.js';
import { optionalMarker } from '../common/optional-marker.js';
import { relationType } from '../common/type.js';

export function relation(
  options: NormalizedRelationOptions,
  anotations: string,
): string {
  return [
    options.name,
    [relationType(options), optionalMarker(options)].join(''),
    anotations,
  ]
    .filter(Boolean)
    .join(' ');
}
