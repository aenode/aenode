import { isOwnerOnly, isPublic } from '@aenode/metadata';
import {
  Injectable,
  UnauthorizedException,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { Env } from '../env/env.js';
import { AuthJwtService } from '../services/auth-jwt.service.js';
import { RequestService } from '../services/request.service.js';
import { UserCacheService } from '../services/user-cache.service.js';
import type { AuthRequest } from '../types/auth-request.js';

@Injectable()
export class OwnerGuard implements CanActivate {
  constructor(
    protected readonly reflector: Reflector,
    protected readonly jwtService: AuthJwtService,
    protected readonly requestService: RequestService,
    protected readonly userCache: UserCacheService,
    protected readonly config: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const byPassAuthGuard = this.config.get(Env.BYPASS_AUTH_GUARD);

    if (byPassAuthGuard === 'true' || isPublic(context, this.reflector)) {
      return true;
    }

    const req = context.switchToHttp().getRequest<AuthRequest>();

    if (isOwnerOnly(context, this.reflector)) {
      return true;
    }

    const token = this.requestService.extractToken(req);

    try {
      const jwtPayload = await this.jwtService.verifyJwt(token);
      req.auth = jwtPayload;
      req.user = this.userCache.findBySessionId(jwtPayload.sub);
    } catch {
      throw new UnauthorizedException('Invalid token');
    }

    return true;
  }
}
