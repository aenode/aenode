import { SetMetadata, type ExecutionContext } from '@nestjs/common';
import type { Reflector } from '@nestjs/core';

export const ROLES_METADATA_TOKEN = Symbol('ROLES_METADATA_TOKEN');

export const Roles = (roles: Lowercase<string>[]) =>
  SetMetadata(ROLES_METADATA_TOKEN, roles);

export function getRoles(context: ExecutionContext, reflector: Reflector) {
  return reflector.getAllAndMerge<string[]>(ROLES_METADATA_TOKEN, [
    context.getClass(),
    context.getHandler(),
  ]);
}
