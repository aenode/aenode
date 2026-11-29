import type { Prisma } from '../../../generated/prisma/client.js';
import type { RoleDto } from '../../role/dto/role.dto.js';

export class UserRoleDto
  implements Prisma.UserRoleGetPayload<{ include: { role: true } }>
{
  role: RoleDto;
  id: number;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  userId: number;
  roleId: number;
}
