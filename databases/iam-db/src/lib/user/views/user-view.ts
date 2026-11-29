import type { Prisma } from '../../../generated/prisma/client.js';

export type UserView = Prisma.UserGetPayload<{
  include: {
    userRoles: { select: { role: true } };
    userPermissions: { select: { permission: true } };
    otp: true;
    sessions: true;
  };
}>;
