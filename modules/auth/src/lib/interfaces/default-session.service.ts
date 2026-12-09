import { NotImplementedException } from '@nestjs/common';
import type { SessionCreateInput, SessionData } from '../types/session-data.js';

/**
 * Auth user needs a session service to create session and find all sessions
 */
export class DefaultSessionService {
  async createSession<I extends SessionCreateInput>(
    data: I,
  ): Promise<SessionData> {
    throw new NotImplementedException({ data });
  }

  async findManySessions(): Promise<SessionData[]> {
    throw new NotImplementedException();
  }

  async deleteSessionById(sessionId: number): Promise<void> {
    throw new NotImplementedException({ sessionId });
  }

  async deleteAllSessionBySessionId(sessionId: number): Promise<void> {
    throw new NotImplementedException({ sessionId });
  }
}
