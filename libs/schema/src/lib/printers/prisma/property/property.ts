import type { NormalizedPropertyOptions } from '@aenode/schema';
import { optionalMarker, type } from '../common/index.js';

export function property(
  options: NormalizedPropertyOptions,
  annotations: string,
): string {
  return [
    options.name,
    [type(options), optionalMarker(options)].join(''),
    annotations,
  ]
    .filter(Boolean)
    .join(' ');
}
