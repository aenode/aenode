import { SetMetadata, type ExecutionContext } from '@nestjs/common';
import type { Reflector } from '@nestjs/core';

export const PERMISSINS_METADATA_TOKEN = Symbol('PERMISSINS_METADATA_TOKEN');

/**
 * Set required permissions for the target operation or resource
 *
 * @param permissions
 * @returns
 */
export const Permissions = (permissions: Lowercase<string>[]) =>
  SetMetadata(PERMISSINS_METADATA_TOKEN, permissions);

/**
 * Get required permissions for the target operation or resource
 *
 * @param context
 * @param reflector
 * @returns
 */
export function getPermissions(
  context: ExecutionContext,
  reflector: Reflector,
) {
  return reflector.getAllAndMerge<string[]>(PERMISSINS_METADATA_TOKEN, [
    context.getClass(),
    context.getHandler(),
  ]);
}
