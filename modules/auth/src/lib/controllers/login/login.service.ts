import { verifyPassword } from '@aenode/hash';
import { OtpManagerService } from '@aenode/otp';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import type { Request } from 'express';
import { DefaultSessionService } from '../../interfaces/default-session.service.js';
import { AuthJwtService } from '../../services/auth-jwt.service.js';
import { RequestService } from '../../services/request.service.js';
import { SessionCacheService } from '../../services/session.cache.service.js';
import { UserCacheService } from '../../services/user-cache.service.js';
import type { AuthRequest } from '../../types/auth-request.js';
import type { UserData } from '../../types/user-data.js';
import { LoginResponseDto } from './dtos/login-response.dto.js';
import { LoginWithOtp } from './dtos/login-with-otp.dto.js';
import { LoginDto } from './dtos/login.dto.js';
import type { MessageDto } from './dtos/message.dto.js';

@Injectable()
export class LoginService {
  constructor(
    protected readonly userCache: UserCacheService,
    protected readonly sessionCache: SessionCacheService,
    protected readonly sessionService: DefaultSessionService,
    protected readonly requestService: RequestService,
    protected readonly jwt: AuthJwtService,
    protected readonly otpService: OtpManagerService,
  ) {}

  protected async createSession(user: UserData, req: Request) {
    const { id: userId } = user;
    const { deviceUuid, ipAddress, userAgent } =
      this.requestService.extractSessionData(req);

    const session = await this.sessionService.createSession({
      userId,
      deviceUuid,
      ipAddress,
      userAgent,
    });

    const token = await this.jwt.sign({ sub: session.id });

    this.sessionCache.add(session);

    return { token, deviceUuid };
  }

  async login(data: LoginDto, req: AuthRequest): Promise<LoginResponseDto> {
    const user = this.userCache.findByUsername(data.username);

    const isPasswordVerified = await verifyPassword(
      user.password,
      data.password,
    );

    if (!isPasswordVerified) {
      throw new UnauthorizedException('Wrong password');
    }

    return await this.createSession(user, req);
  }

  async loginWithOtp(
    data: LoginWithOtp,
    req: Request,
  ): Promise<LoginResponseDto> {
    const user = this.userCache.findByUsername(data.username);

    if (!user.otpSecret) {
      throw new UnauthorizedException('2FA not enabled');
    }
    if (await this.otpService.verify(data.otp, user.otpSecret)) {
      return await this.createSession(user, req);
    }

    throw new UnauthorizedException('Invalid otp');
  }

  async logout(sessionId: number): Promise<MessageDto> {
    this.sessionCache.remove(sessionId);
    await this.sessionService.deleteSessionById(sessionId);
    return { message: 'Bye' };
  }

  async logoutAll(sessionId: number): Promise<MessageDto> {
    this.sessionCache.removeAll(sessionId);
    await this.sessionService.deleteAllSessionBySessionId(sessionId);
    return { message: 'Bye' };
  }
}
