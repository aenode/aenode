import type { Prisma } from '../../generated/prisma/client.js';
import type { UserCreateDto } from './dtos/user-create.dto.js';
import type { UserFindManyDto } from './dtos/user-find-many.dto.js';
import { userInclude } from './views/user-include.js';

export class UserService {
  constructor(protected readonly delegate: Prisma.UserDelegate) {}

  async findMany(query: UserFindManyDto) {
    return await this.delegate.findMany({
      ...query,
      include: userInclude,
    });
  }

  async findByUsername(username: string) {
    return await this.delegate.findUniqueOrThrow({
      where: { username, tags: {}, notes: {} },
      include: userInclude,
    });
  }

  async findById(id: number) {
    return await this.delegate.findUniqueOrThrow({
      where: { id },
      include: userInclude,
    });
  }

  async create(data: UserCreateDto) {
    return await this.delegate.create({ data, include: userInclude });
  }

  async update(id: number, data: UserCreateDto) {
    return await this.delegate.update({
      where: { id },
      data,
      include: userInclude,
    });
  }

  async deleteById(id: number) {
    return await this.delegate.update({
      where: { id },
      data: { isActive: false },
      include: userInclude,
    });
  }
}
