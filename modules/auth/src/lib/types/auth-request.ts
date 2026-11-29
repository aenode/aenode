import type { Request } from 'express';

export type JwtPayload = {
  sub: number;
};

export type UserPayload = {
  roles: Set<string>;
  permissions: Set<string>;
};

export type AuthRequest = Request & { auth?: JwtPayload; user?: UserPayload };
