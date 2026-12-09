import type {
  BaseCreateUserSession,
  BaseSession,
  DefaultSessionService,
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

  async findManySessions(): Promise<BaseSession[]> {
    return await this.findMany();
  }

  async createSession<I extends BaseCreateUserSession>(
    data: I,
  ): Promise<BaseSession> {
    const r = await this.createOne(data);
    return { id: r.id, userId: r.userId, deviceUuid: '' };
  }
}
