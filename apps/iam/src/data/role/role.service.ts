import type { Prisma } from '@aenode/iam-db/client';
import { RoleDelegateService } from '@aenode/iam-db/nestjs';
import { InjectPrismaDelegate } from '@aenode/prisma';
import { Injectable } from '@nestjs/common';

@Injectable()
export class RoleService extends RoleDelegateService {
  constructor(@InjectPrismaDelegate('Role') delegate: Prisma.RoleDelegate) {
    super(delegate);
  }
}
