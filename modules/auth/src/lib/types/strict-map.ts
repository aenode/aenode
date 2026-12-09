import { UnauthorizedException } from '@nestjs/common';

export class StrictMap<K, V> extends Map<K, V> {
  override get(key: K, errorMessage?: string): V {
    const result = super.get(key);

    if (result !== undefined) {
      return result;
    }

    throw new UnauthorizedException(errorMessage);
  }
}
