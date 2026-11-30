import {
  Injectable,
  UnauthorizedException,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { getPermissions } from '../metadata/permissions.js';
import { isPublic } from '../metadata/public.js';
import { getRoles } from '../metadata/roles.js';
import { AuthUserService } from '../services/auth-user.service.js';
import type { AuthRequest } from '../types/auth-request.js';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(
    protected readonly reflector: Reflector,
    protected readonly jwt: JwtService,
    protected readonly authUserService: AuthUserService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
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
