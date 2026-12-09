import { SetMetadata, type ExecutionContext } from '@nestjs/common';
import type { Reflector } from '@nestjs/core';

export const ADMIN_ONLY_METADATA_KEY = Symbol('ADMIN_ONLY_METADATA_KEY');

export const AdminOnly = () => SetMetadata(ADMIN_ONLY_METADATA_KEY, true);

export function isAdminOnly(context: ExecutionContext, reflector: Reflector) {
  return reflector.getAllAndOverride(ADMIN_ONLY_METADATA_KEY, [
    context.getClass(),
    context.getHandler(),
  ]);
}
