import type { Prisma } from '@aenode/iam-db/client';
import { UserPermissionDelegateService } from '@aenode/iam-db/nestjs';
import { InjectPrismaDelegate } from '@aenode/prisma';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserPermissionService extends UserPermissionDelegateService {
  constructor(
    @InjectPrismaDelegate('UserPermission')
    delegate: Prisma.UserPermissionDelegate,
  ) {
    super(delegate);
  }
}
