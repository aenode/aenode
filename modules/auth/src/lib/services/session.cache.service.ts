import { Injectable } from '@nestjs/common';
import type { CacheService } from '../interfaces/cache.service.js';
import type { SessionData } from '../types/session-data.js';
import { StrictMap } from '../types/strict-map.js';

type SessionId = number;

const cache = new StrictMap<SessionId, () => SessionData>();

@Injectable()
export class SessionCacheService
  implements CacheService<SessionId, SessionData>
{
  add(value: SessionData): void {
    cache.set(value.id, () => value);
  }
  get(sessionId: number): SessionData {
    return cache.get(sessionId, 'Session is not in the cache')();
  }

  async load(sessions: SessionData[]) {
    cache.clear();

    for (const session of sessions) {
      this.add(session);
    }
  }

  remove(sessionId: number): void {
    cache.delete(sessionId);
  }

  update(sessionId: number, data: Partial<SessionData>): void {
    const current = cache.get(sessionId)();
    cache.set(sessionId, () => ({ ...current, ...data }));
  }

  removeAll(sessionId: number): void {
    const session = cache.get(sessionId)();

    for (const getSession of cache.values()) {
      const current = getSession();
      if (current.userId === session.userId) {
        this.remove(current.id);
      }
    }
  }
}
