import type { Prisma } from '@aenode/iam-db/client';
import { SessionDelegateService } from '@aenode/iam-db/nestjs';
import { InjectPrismaDelegate } from '@aenode/prisma';
import { Injectable } from '@nestjs/common';

@Injectable()
export class SessionService extends SessionDelegateService {
  constructor(
    @InjectPrismaDelegate('Session') delegate: Prisma.SessionDelegate,
  ) {
    super(delegate);
  }
}
