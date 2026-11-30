import {
  AuthModule,
  AuthUserService,
  type AuthSession,
  type AuthUser,
} from '@aenode/auth';
import { PrismaClient } from '@aenode/iam-db/client';
import { InjectPrismaClient } from '@aenode/prisma';
import { Module, type OnModuleInit } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import {
  DataModule,
  RoleService,
  SessionService,
  UserRoleService,
} from '../data/index.js';
import { UserService } from '../data/user/user.service.js';
import { AppController } from './app.controller.js';

@Module({
  imports: [ConfigModule.forRoot({ cache: true }), AuthModule, DataModule],
  controllers: [AppController],
})
export class SeedModule implements OnModuleInit {
  constructor(
    @InjectPrismaClient() protected readonly client: PrismaClient,
    protected readonly authUserService: AuthUserService,
    protected readonly config: ConfigService,
    protected readonly userService: UserService,
    protected readonly roleService: RoleService,
    protected readonly userRoleService: UserRoleService,
    protected readonly sessionService: SessionService,
  ) {}

  protected async createAdminRole() {
    return await this.roleService.upsertOneByName({ name: 'ADMIN' });
  }

  protected async createRootUser() {
    const username = this.config.getOrThrow('ROOT_USERNAME');
    const password = this.config.getOrThrow('ROOT_PASSWORD');

    return await this.userService.upsertOneByUsername({
      firstName: 'ROOT',
      lastName: 'ROOT',
      username,
      password,
    });
  }

  async onModuleInit() {
    const adminRole = await this.createAdminRole();
    const rootUser = await this.createRootUser();
    await this.userRoleService.upsertOneByUserIdAndRoleId({
      userId: rootUser.id,
      roleId: adminRole.id,
    });

    const sessions = await this.sessionService.findMany();
    const users = await this.userService.findMany();

    const authUsers = users.map((e) => {
      return {
        id: e.id,
        username: e.username,
        password: e.password,
        permissions: new Set(e.userPermissions.map((e) => e.permission.name)),
        roles: new Set(e.userRoles.map((e) => e.role.name)),
      } as AuthUser;
    });
    const authSessions = sessions.map(
      (e) => ({ id: e.id, userId: e.userId }) as AuthSession,
    );

    this.authUserService.load(authUsers, authSessions);
  }
}
