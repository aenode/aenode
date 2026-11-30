import type { Request } from 'express';

export type JwtPayload = {
  /**
   * Session id
   */
  sub: number;
};

export type AuthUser = {
  id: number;
  username: string;
  password: string;
  roles: Set<string>;
  permissions: Set<string>;
};

export type AuthSession = {
  id: number;
  userId: number;
};

export type AuthRequest = Request & {
  auth?: JwtPayload;
  user?: AuthUser;
};
