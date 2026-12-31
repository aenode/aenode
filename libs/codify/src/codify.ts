export function codify(value: unknown): string {
  if (typeof value === 'number' || typeof value === 'boolean') {
    return `${value.toString()}`;
  } else {
    return JSON.stringify(value);
  }
}
