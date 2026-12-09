import { isPublic } from '@aenode/metadata';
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
import { type AuthRequest, type JwtPayload } from '../types/auth-request.js';

@Injectable()
export class AuthGuard implements CanActivate {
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

    const token = this.extractJwtToken(req);
    try {
      const jwtPayload = await this.jwt.verifyAsync<JwtPayload>(token);
      req.auth = jwtPayload;
      req.user = this.authUserService.findBySessionId(jwtPayload.sub);
    } catch {
      throw new UnauthorizedException('Invalid token');
    }

    return true;
  }

  extractJwtTokenFromCookies(req: AuthRequest) {
    return req.cookies?.['authorization'];
  }

  extractJwtToken(req: AuthRequest) {
    const authorization =
      req.headers.authorization ?? req.cookies?.['authorization'];

    if (!authorization) {
      throw new UnauthorizedException('authorization token is not provided');
    }

    const [type, token] = authorization.split(' ');

    if (type !== 'Bearer') {
      throw new UnauthorizedException('Invalid token type');
    }

    return token;
  }
}
