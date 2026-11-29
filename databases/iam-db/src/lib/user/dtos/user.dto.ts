import type { UserRoleDto } from '../../user-role/dtos/user-role.dto.js';
import type { UserView } from '../views/user-view.js';

export class UserDto implements UserView {
  userRoles: UserRoleDto[];
  userPermissions: {
    permission: {
      name: string;
      id: number;
      createdAt: Date;
      updatedAt: Date;
      isActive: boolean;
    };
  }[];
  otp: {
    id: number;
    createdAt: Date;
    updatedAt: Date;
    isActive: boolean;
    userId: number;
    secret: string;
    isEnabled: boolean;
  } | null;
  sessions: {
    id: number;
    createdAt: Date;
    updatedAt: Date;
    isActive: boolean;
    userId: number;
    ipAddress: string;
    agent: string;
    deviceUUID: string;
  }[];
  id: number;
  uuid: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  middleName: string | null;
  tags: string[];
  notes: string;
}
