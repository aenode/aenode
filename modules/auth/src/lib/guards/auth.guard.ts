import {
  Injectable,
  UnauthorizedException,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { isPublic } from '../metadata/public.js';
import type { AuthRequest } from '../types/auth-request.js';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    protected readonly reflector: Reflector,
    protected readonly jwt: JwtService,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    if (isPublic(context, this.reflector)) {
      return true;
    }

    const req = context.switchToHttp().getRequest<AuthRequest>();

    const authorization = req.headers.authorization;

    if (!authorization) {
      throw new UnauthorizedException('authorization token is not provided');
    }

    const [type, token] = authorization.split(' ');

    if (type !== 'Bearer') {
      throw new UnauthorizedException('Invalid token type');
    }

    try {
      req.auth = await this.jwt.verifyAsync(token);
    } catch {
      throw new UnauthorizedException('Invalid token');
    }

    return true;
  }
}
