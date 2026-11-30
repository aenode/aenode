import { Module } from '@nestjs/common';
import { OtpDataModule } from './otp/otp-data.module.js';
import { PermissionDataModule } from './permission/permission-data.module.js';
import { RoleDataModule } from './role/role-data.module.js';
import { SessionDataModule } from './session/session-data.module.js';
import { UserPermissionDataModule } from './user-permission/user-permission-data.module.js';
import { UserRoleDataModule } from './user-role/user-role-data.module.js';
import { UserDataModule } from './user/user-data.module.js';

const dataModules = [
  OtpDataModule,
  PermissionDataModule,
  RoleDataModule,
  SessionDataModule,
  UserDataModule,
  UserPermissionDataModule,
  UserRoleDataModule,
];
@Module({
  imports: [...dataModules],
  exports: [...dataModules],
})
export class DataModule {}
