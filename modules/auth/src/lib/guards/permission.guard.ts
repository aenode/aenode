import { getPermissions, getRoles, isPublic } from '@aenode/metadata';
import {
  Injectable,
  UnauthorizedException,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { Env } from '../env/env.js';
import { AuthUserService } from '../services/auth-user.service.js';
import type { AuthRequest } from '../types/auth-request.js';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(
    protected readonly reflector: Reflector,
    protected readonly jwt: JwtService,
    protected readonly authUserService: AuthUserService,
    protected readonly config: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const byPassAuthGuard = this.config.get(Env.BYPASS_AUTH_GUARD);
    if (byPassAuthGuard === 'true') {
      return true;
    }
    if (isPublic(context, this.reflector)) {
      return true;
    }
    const req = context.switchToHttp().getRequest<AuthRequest>();

    const requiredPermissions = getPermissions(context, this.reflector);
    const requiredRoles = getRoles(context, this.reflector);

    const user = req.user;

    if (!user) {
      throw new UnauthorizedException('User data is not set');
    }

    // Check permissions
    for (const permission of requiredPermissions) {
      if (!user.permissions.has(permission)) {
        throw new UnauthorizedException(
          `User does not have the permission, ${permission}`,
        );
      }
    }

    // Check roles
    for (const role of requiredRoles) {
      if (!user.roles.has(role)) {
        throw new UnauthorizedException(`User does not have the role, ${role}`);
      }
    }

    return true;
  }
}
