import { NotImplementedException } from '@nestjs/common';
import type { UserData } from '../types/user-data.js';
/**
 * Auth module needs a user service to find all users
 */
export class DefaultUserService {
  async findManyUsers(): Promise<UserData[]> {
    throw new NotImplementedException();
  }

  async enable2FA(_userId: number, _secret: string): Promise<UserData> {
    throw new NotImplementedException();
  }
}
