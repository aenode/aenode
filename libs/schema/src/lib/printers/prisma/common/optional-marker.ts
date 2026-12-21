export function optionalMarker<
  T extends { isArray?: boolean; required?: boolean },
>(options: T): string {
  if (options.isArray) {
    return '';
  }
  return options.required ? '' : '?';
}
