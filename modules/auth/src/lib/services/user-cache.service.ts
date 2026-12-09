import { Injectable } from '@nestjs/common';
import type { CacheService } from '../interfaces/cache.service.js';
import { StrictMap } from '../types/strict-map.js';
import type { UserData } from '../types/user-data.js';
import { SessionCacheService } from './session.cache.service.js';

type UserId = number;
type Username = string;

const userByUserId = new StrictMap<UserId, () => UserData>();
const userIdByUsername = new StrictMap<Username, UserId>();

@Injectable()
export class UserCacheService implements CacheService<UserId, UserData> {
  constructor(protected readonly sessionService: SessionCacheService) {}
  add(user: UserData): void {
    userByUserId.set(user.id, () => user);
  }

  get(userId: number): UserData {
    return userByUserId.get(userId)();
  }

  async load(sessions: UserData[]) {
    userByUserId.clear();

    for (const user of sessions) {
      this.add(user);
    }
  }

  findByUsername(username: string) {
    return userByUserId.get(
      userIdByUsername.get(username, 'UserId not found by username'),
      'User not found by userId',
    )();
  }

  findBySessionId(sessionId: number): UserData | undefined {
    const session = this.sessionService.get(sessionId);
    return userByUserId.get(session.userId, 'User not found by userId')();
  }
}
