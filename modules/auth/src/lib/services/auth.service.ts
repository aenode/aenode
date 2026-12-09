import { verifyPassword } from '@aenode/hash';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import { v7 } from 'uuid';
import type { LoginDto } from '../dtos/login.dto.js';
import type { BaseCreateUserSession } from '../dtos/session.dto.js';
import type { AuthRequest, JwtPayload } from '../types/auth-request.js';
import { AuthUserService } from './auth-user.service.js';
import { DefaultSessionService } from './default-session.service.js';

@Injectable()
export class AuthService {
  constructor(
    protected readonly userService: AuthUserService,
    protected readonly sessionService: DefaultSessionService,
    protected readonly jwtService: JwtService,
  ) {}

  async sign(payload: JwtPayload): Promise<string> {
    return this.jwtService.signAsync(payload);
  }
  async verifyJwt(token: string): Promise<JwtPayload> {
    return this.jwtService.verifyAsync(token);
  }

  async login(data: LoginDto, req: AuthRequest) {
    const foundUser = this.userService.findByUsernameOrThrow(data.username);

    if (await verifyPassword(foundUser?.password, data.password)) {
      const newSession = await this.sessionService.createSession({
        userId: foundUser.id,

        ...this.extractUserSessionData(req),
      });

      const { id: sub, deviceUuid } = newSession;

      const token = await this.sign({ sub });

      this.userService.addSession(newSession);

      return { token, deviceUuid };
    }

    throw new UnauthorizedException('Wrong password');
  }

  extractUserSessionData(req: Request): Omit<BaseCreateUserSession, 'userId'> {
    const deviceUuid =
      req.headers['x-device-uuid']?.toString() ??
      req.cookies?.['deviceUuid'] ??
      v7();
    const ipAddress = req.ip;
    const userAgent = req.headers['user-agent'];

    return {
      deviceUuid,
      ipAddress,
      userAgent,
    };
  }
}
