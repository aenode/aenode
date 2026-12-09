import { NotImplementedException } from '@nestjs/common';
import type { BaseUser } from '../dtos/user.dto.js';

export class DefaultUserService {
  async findManyUsers(): Promise<BaseUser[]> {
    throw new NotImplementedException();
  }
}
