import type { Request } from 'express';
import type { JwtPayload } from './jwt-payload.js';
import type { UserData } from './user-data.js';

export type AuthRequest = Request & {
  auth?: JwtPayload;
  user?: UserData;
};
