import { Injectable, UnauthorizedException } from '@nestjs/common';
import type { AuthSession, AuthUser } from '../types/auth-request.js';

class StrinctMap<K, V> extends Map<K, V> {
  override get(key: K, errorMessage?: string): V | undefined {
    const result = this.get(key);

    if (result !== undefined) {
      return result;
    }

    throw new UnauthorizedException(errorMessage);
  }
}

@Injectable()
export class AuthUserService {
  protected userIdBySessionId: StrinctMap<number, number>;
  protected authUserByUserId: StrinctMap<number, AuthUser>;
  protected userIdByUsername: StrinctMap<string, number>;

  protected loadSessions(sessions: AuthSession[]) {
    this.userIdBySessionId = new StrinctMap();
    for (const s of sessions) {
      this.userIdBySessionId.set(s.id, s.userId);
    }
  }

  protected loadUsers(users: AuthUser[]) {
    this.authUserByUserId = new StrinctMap();
    this.userIdByUsername = new StrinctMap();
    for (const u of users) {
      this.authUserByUserId.set(u.id, u);
      this.userIdByUsername.set(u.username, u.id);
    }
  }

  load(users: AuthUser[], sessions: AuthSession[]) {
    this.loadSessions(sessions);
    this.loadUsers(users);
  }

  findBySessionId(sessionID: number): AuthUser | undefined {
    const userId = this.userIdBySessionId.get(sessionID);
    return userId ? this.authUserByUserId.get(userId) : undefined;
  }

  findByUsername(username: string) {
    const userId = this.userIdByUsername.get(username);
    return userId ? this.authUserByUserId.get(userId) : undefined;
  }
}
