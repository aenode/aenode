import { DefaultUserService, type UserData } from '@aenode/auth';
import { EncryptionService } from '@aenode/encryption';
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
export class UserService
  extends UserDelegateService
  implements DefaultUserService
{
  constructor(
    @InjectPrismaDelegate('User') delegate: Prisma.UserDelegate,
    protected readonly encryptionService: EncryptionService,
  ) {
    super(delegate);
  }

  protected override async prepareData<T extends UserCreateDto | UserUpdateDto>(
    data: T,
  ): Promise<T> {
    const user = { ...data };
    if (user.password !== undefined) {
      user.password = await hashPassword(user.password);
    }

    if (user.otpSecret !== undefined) {
      user.otpSecret = this.encryptionService.encode(user.otpSecret);
    }

    return user;
  }

  async findManyUsers(): Promise<UserData[]> {
    const users = await this.findMany();

    return await Promise.all(
      users.map((u) => {
        const otpSecret = u.otpSecret
          ? this.encryptionService.decode(u.otpSecret)
          : u.otpSecret;

        return {
          id: u.id,
          username: u.username,
          password: u.password,
          roles: new Set(u.userRoles.map((e) => e.role.name)),
          permissions: new Set(u.userPermissions.map((e) => e.permission.name)),
          otpSecret: otpSecret ?? undefined,
        };
      }),
    );
  }

  async enable2FA(userId: number, otpSecret: string): Promise<void> {
    await this.updateOneById(userId, { otpSecret });
  }
}
