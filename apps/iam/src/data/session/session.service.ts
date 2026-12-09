import type {
  DefaultSessionService,
  SessionCreateInput,
  SessionData,
} from '@aenode/auth';
import type { Prisma } from '@aenode/iam-db/client';
import { SessionDelegateService } from '@aenode/iam-db/nestjs';
import { InjectPrismaDelegate } from '@aenode/prisma';
import { Injectable } from '@nestjs/common';

@Injectable()
export class SessionService
  extends SessionDelegateService
  implements DefaultSessionService
{
  constructor(
    @InjectPrismaDelegate('Session') delegate: Prisma.SessionDelegate,
  ) {
    super(delegate);
  }

  async findManySessions(): Promise<SessionData[]> {
    const result = await this.findMany();

    return result.map((e) => ({
      ...e,
      userAgent: e.userAgent ?? undefined,
      ipAddress: e.ipAddress ?? undefined,
    }));
  }

  async deleteSessionById(sessionId: number): Promise<void> {
    await this.softDeleteOneById(sessionId);
  }

  async deleteAllSessionBySessionId(sessionId: number): Promise<void> {
    await this.delegate.updateMany({
      where: { id: sessionId },
      data: { isActive: false },
    });
  }

  async createSession<I extends SessionCreateInput>(
    data: I,
  ): Promise<SessionData> {
    const created = await this.createOne({
      userId: data.userId,
      ipAddress: data.ipAddress ?? '',
    });
    return {
      id: created.id,
      userId: created.userId,
      deviceUuid: created.deviceUuid,
      ipAddress: created.ipAddress ?? undefined,
      userAgent: created.userAgent ?? undefined,
    };
  }
}
