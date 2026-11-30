import type { Prisma } from '@aenode/iam-db/client';
import { UserRoleDelegateService } from '@aenode/iam-db/nestjs';
import { InjectPrismaDelegate } from '@aenode/prisma';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserRoleService extends UserRoleDelegateService {
  constructor(
    @InjectPrismaDelegate('UserRole') delegate: Prisma.UserRoleDelegate,
  ) {
    super(delegate);
  }
}
