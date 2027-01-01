import { SetMetadata, type ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export const PublicMetaKey = 'PublicMetaKey';
export const Public = () => SetMetadata(PublicMetaKey, true);
export const getPublicMeta = (context: ExecutionContext, reflector: Reflector) =>
  reflector.getAllAndOverride<boolean>(PublicMetaKey, [context.getHandler(), context.getClass()]);

export const RolesMetaKey = 'RolesMetaKey';
export const Roles = (...roles: string[]) => SetMetadata(RolesMetaKey, roles);
export const getRolesMeta = (context: ExecutionContext, reflector: Reflector) =>
  reflector.getAll<string[]>(RolesMetaKey, [context.getHandler(), context.getClass()]);

export const PermissionsMetaKey = 'PermissionsMetaKey';
export const Permissions = (...permissions: string[]) =>
  SetMetadata(PermissionsMetaKey, permissions);
export const getPermissionsMeta = (context: ExecutionContext, reflector: Reflector) =>
  reflector.getAll<string[]>(PermissionsMetaKey, [context.getHandler(), context.getClass()]);
