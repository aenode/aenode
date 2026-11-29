import type { Prisma } from '../../../generated/prisma/client.js';

export const userInclude: Readonly<Prisma.UserInclude> = {
  userRoles: { select: { role: { select: { name: true } } } },
  userPermissions: { select: { permission: { select: { name: true } } } },
  otp: true,
  sessions: true,
};
