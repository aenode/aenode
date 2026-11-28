import type { Prisma } from '@aenode/iam-db/client';
import { InjectPrismaDelegate } from '@aenode/prisma';
import { Injectable } from '@nestjs/common';
import { hash } from 'node:crypto';
import type { UserCreateDto } from './dtos/user-create.dto.js';
import type { UserUpdateDto } from './dtos/user-update.dto.js';

@Injectable()
export class UserService {
  constructor(
    @InjectPrismaDelegate('User')
    protected readonly delegate: Prisma.UserDelegate,
  ) {}

  protected hashPassword<T extends Partial<Pick<UserCreateDto, 'password'>>>(
    data: T,
  ): T {
    if (data.password) {
      data.password = hash('sha256', data.password);
    }

    return data;
  }

  findByUsername(username: string) {
    return this.delegate.findUnique({ where: { username } });
  }

  findById(id: number) {
    return this.delegate.findUnique({ where: { id } });
  }

  async findMany() {
    return await this.delegate.findMany();
  }

  create(data: UserCreateDto) {
    data = this.hashPassword(data);
    return this.delegate.upsert({
      where: { username: data.username },
      create: data,
      update: data,
      select: { id: true },
    });
  }

  update(id: number, data: UserUpdateDto) {
    data = this.hashPassword(data);
    return this.delegate.update({ where: { id }, data });
  }
}
