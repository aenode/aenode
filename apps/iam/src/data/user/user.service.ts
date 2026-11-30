import type { Prisma } from '@aenode/iam-db/client';
import { UserDelegateService } from '@aenode/iam-db/nestjs';
import { InjectPrismaDelegate } from '@aenode/prisma';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService extends UserDelegateService {
  constructor(@InjectPrismaDelegate('User') delegate: Prisma.UserDelegate) {
    super(delegate);
  }

  override get include(): Prisma.UserInclude {
    return {
      userRoles: { include: { role: true } },
      userPermissions: { include: { permission: true } },
    };
  }
}
