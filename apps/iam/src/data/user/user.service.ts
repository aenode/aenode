import { hashPassword } from '@aenode/hash';
import type { Prisma } from '@aenode/iam-db/client';
import {
  UserCreateDto,
  UserDelegateService,
  UserUpdateDto,
} from '@aenode/iam-db/nestjs';
import { InjectPrismaDelegate } from '@aenode/prisma';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService extends UserDelegateService {
  constructor(@InjectPrismaDelegate('User') delegate: Prisma.UserDelegate) {
    super(delegate);
  }

  protected override async prepareData<T extends UserCreateDto | UserUpdateDto>(
    data: T,
  ): Promise<T> {
    const rdata = { ...data };
    if (rdata.password !== undefined) {
      rdata.password = await hashPassword(rdata.password);
    }

    return rdata;
  }
}
