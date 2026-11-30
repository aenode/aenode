import type { Prisma } from '@aenode/iam-db/client';
import { PermissionDelegateService } from '@aenode/iam-db/nestjs';
import { InjectPrismaDelegate } from '@aenode/prisma';
import { Injectable } from '@nestjs/common';

@Injectable()
export class PermissionService extends PermissionDelegateService {
  constructor(
    @InjectPrismaDelegate('Permission') delegate: Prisma.PermissionDelegate,
  ) {
    super(delegate);
  }
}
