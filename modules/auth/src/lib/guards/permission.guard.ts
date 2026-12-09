import { getPermissions, getRoles, isPublic } from '@aenode/metadata';
import {
  Injectable,
  UnauthorizedException,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { Env } from '../env/env.js';
import { UserCacheService } from '../services/user-cache.service.js';
import type { AuthRequest } from '../types/auth-request.js';

export function checkUserPolicies(required: string[], given: Set<string>) {
  if (required && required.length > 0) {
    return required.some((role) => given.has(role));
  }
  return true;
}

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(
    protected readonly reflector: Reflector,
    protected readonly authUserService: UserCacheService,
    protected readonly config: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const byPassAuthGuard = this.config.get(Env.BYPASS_AUTH_GUARD);

    if (byPassAuthGuard === 'true' || isPublic(context, this.reflector)) {
      return true;
    }

    const req = context.switchToHttp().getRequest<AuthRequest>();
    const requiredPermissions = getPermissions(context, this.reflector);
    const requiredRoles = getRoles(context, this.reflector);

    const user = req.user;

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    if (!checkUserPolicies(requiredPermissions, user.permissions)) {
      throw new UnauthorizedException(
        `Not have any of required permissions, ${requiredPermissions}`,
      );
    }

    if (!checkUserPolicies(requiredRoles, user.roles)) {
      throw new UnauthorizedException(
        `Not have any of required roles, ${requiredPermissions}`,
      );
    }

    return true;
  }
}
