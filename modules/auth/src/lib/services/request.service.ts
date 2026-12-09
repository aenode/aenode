import { UnauthorizedException } from '@nestjs/common';
import type { Request } from 'express';
import { v7 } from 'uuid';
import type { AuthRequest } from '../types/auth-request.js';
import type { SessionCreateInput } from '../types/session-data.js';

export class RequestService {
  extractSessionData(
    req: Request,
  ): Required<Omit<SessionCreateInput, 'userId'>> {
    const deviceUuid =
      req.headers['x-device-uuid']?.toString() ??
      req.cookies?.['deviceUuid'] ??
      v7();

    const ipAddress = req.ip ?? '0.0.0.0';
    const userAgent = req.headers['user-agent'] ?? 'Unkown';

    return {
      deviceUuid,
      ipAddress,
      userAgent,
    };
  }

  extractTokenFromCookies(req: AuthRequest): string | undefined {
    return req.cookies?.['authorization'];
  }

  extractTokenFromHeaders(req: AuthRequest): string | undefined {
    const authorization = req.headers.authorization;

    if (!authorization) {
      return undefined;
    }

    const [type, token] = authorization.split(' ');

    if (type !== 'Bearer') {
      throw new UnauthorizedException('Invalid token type');
    }
    return token;
  }

  extractToken(req: Request): string {
    const token =
      this.extractTokenFromCookies(req) ?? this.extractTokenFromHeaders(req);

    if (!token) {
      throw new UnauthorizedException('Authorization token is not provided');
    }

    return token;
  }
}
