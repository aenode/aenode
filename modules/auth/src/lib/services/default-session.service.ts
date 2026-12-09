import { NotImplementedException } from '@nestjs/common';
import { BaseCreateUserSession, BaseSession } from '../dtos/session.dto.js';

export class DefaultSessionService {
  async createSession<I extends BaseCreateUserSession>(
    data: I,
  ): Promise<BaseSession> {
    throw new NotImplementedException({ data });
  }

  async findManySessions(): Promise<BaseSession[]> {
    throw new NotImplementedException();
  }
}
