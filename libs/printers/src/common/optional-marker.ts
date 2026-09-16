export function optionalMarker(isRequired?: boolean) {
  return isRequired ? '' : '?';
}
