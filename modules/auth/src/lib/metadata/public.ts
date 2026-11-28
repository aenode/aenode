import { SetMetadata, type ExecutionContext } from '@nestjs/common';
import type { Reflector } from '@nestjs/core';

export const PUBLIC_METADATA_TOKEN = Symbol('PUBLIC_METADATA_TOKEN');

export const Public = () => SetMetadata(PUBLIC_METADATA_TOKEN, true);

export function isPublic(
  context: ExecutionContext,
  reflector: Reflector,
) {
  return reflector.getAllAndOverride(PUBLIC_METADATA_TOKEN, [
    context.getClass(),
    context.getHandler(),
  ]);
}
