import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import type { AuthSession, AuthUser } from '../types/auth-request.js';

class StrinctMap<K, V> extends Map<K, V> {
  override get(key: K, errorMessage?: string): V | undefined {
    const result = super.get(key);

    if (result !== undefined) {
      return result;
    }

    throw new UnauthorizedException(errorMessage);
  }
}

@Injectable()
export class AuthUserService {
  protected static userIdBySessionId: StrinctMap<number, number>;
  protected static authUserByUserId: StrinctMap<number, AuthUser>;
  protected static userIdByUsername: StrinctMap<string, number>;

  protected loadSessions(sessions: AuthSession[]) {
    AuthUserService.userIdBySessionId = new StrinctMap();
    for (const s of sessions) {
      this.addSession(s);
    }
  }

  protected loadUsers(users: AuthUser[]) {
    AuthUserService.authUserByUserId = new StrinctMap();
    AuthUserService.userIdByUsername = new StrinctMap();
    for (const u of users) {
      this.addUser(u);
    }
  }

  addSession(session: AuthSession) {
    AuthUserService.userIdBySessionId.set(session.id, session.userId);
  }

  addUser(user: AuthUser) {
    AuthUserService.authUserByUserId.set(user.id, user);
    AuthUserService.userIdByUsername.set(user.username, user.id);
  }

  load(users: AuthUser[], sessions: AuthSession[]) {
    this.loadSessions(sessions);
    this.loadUsers(users);
  }

  findBySessionId(sessionID: number): AuthUser | undefined {
    const userId = AuthUserService.userIdBySessionId.get(sessionID);
    return userId ? AuthUserService.authUserByUserId.get(userId) : undefined;
  }

  findByUsername(username: string) {
    const userId = AuthUserService.userIdByUsername.get(username);
    return userId ? AuthUserService.authUserByUserId.get(userId) : undefined;
  }

  findByUsernameOrThrow(username: string) {
    const found = this.findByUsername(username);

    if (!found) {
      throw new NotFoundException(`User not found in the cache!`);
    }
    return found;
  }
}
