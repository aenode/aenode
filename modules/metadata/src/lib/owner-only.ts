import { SetMetadata, type ExecutionContext } from '@nestjs/common';
import type { Reflector } from '@nestjs/core';

export const OWNER_ONLY_METADATA_KEY = Symbol('OWNER_ONLY_METADATA_KEY');

export const OwnerOnly = () => SetMetadata(OWNER_ONLY_METADATA_KEY, true);

export function isOwnerOnly(context: ExecutionContext, reflector: Reflector) {
  return reflector.getAllAndOverride(OWNER_ONLY_METADATA_KEY, [
    context.getClass(),
    context.getHandler(),
  ]);
}
