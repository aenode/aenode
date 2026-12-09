import { Injectable } from '@nestjs/common';
import type { CacheService } from '../interfaces/cache.service.js';
import { StrictMap } from '../types/strict-map.js';
import type { UserData } from '../types/user-data.js';
import { SessionCacheService } from './session.cache.service.js';

type UserId = number;
type Username = string;

const cache = new StrictMap<UserId, () => UserData>();
const userIdByUsername = new StrictMap<Username, UserId>();

@Injectable()
export class UserCacheService implements CacheService<UserId, UserData> {
  constructor(protected readonly sessionService: SessionCacheService) {}
  add(user: UserData): void {
    cache.set(user.id, () => user);
  }

  get(userId: number): UserData {
    return cache.get(userId)();
  }

  update(userId: number, data: Partial<UserData>): void {
    const current = cache.get(userId)();
    cache.set(userId, () => {
      return { ...current, ...data };
    });
  }

  async load(users: UserData[]) {
    cache.clear();

    for (const user of users) {
      userIdByUsername.set(user.username, user.id);
      this.add(user);
    }
  }

  remove(userId: number): void {
    cache.delete(userId);
  }

  removeAll(userId: number): void {
    this.remove(userId);
  }

  findByUsername(username: string) {
    return cache.get(
      userIdByUsername.get(username, 'UserId not found by username'),
      'User not found by userId',
    )();
  }

  findBySessionId(sessionId: number): UserData | undefined {
    const session = this.sessionService.get(sessionId);
    return cache.get(session.userId, 'User not found by userId')();
  }
}
