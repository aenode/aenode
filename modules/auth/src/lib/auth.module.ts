import {
  Module,
  type DynamicModule,
  type Provider,
  type Type,
} from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { LoginController } from './controllers/login.controller.js';
import { Env } from './env/env.js';
import { AuthGuard } from './guards/auth.guard.js';
import { PermissionGuard } from './guards/permission.guard.js';
import { AuthUserService } from './services/auth-user.service.js';
import { AuthService } from './services/auth.service.js';
import { DefaultSessionService } from './services/default-session.service.js';
import { DefaultUserService } from './services/default-user.service.js';

export type AuthModuleOptions = {
  imports: Type[];
  providers: Provider[];
};

export function provideSessionService<T extends DefaultSessionService>(
  service: Type<T>,
): Provider {
  return {
    provide: DefaultSessionService,
    useClass: service,
  };
}

export function provideUserService<T extends DefaultUserService>(
  service: Type<T>,
): Provider {
  return {
    provide: DefaultUserService,
    useClass: service,
  };
}

@Module({
  providers: [AuthUserService],
  exports: [AuthUserService],
})
export class AuthModule {
  static forRoot(options: AuthModuleOptions): DynamicModule {
    return {
      module: AuthModule,
      imports: [
        ConfigModule,
        ...options.imports,
        JwtModule.registerAsync({
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory(config: ConfigService) {
            const name = config.getOrThrow(Env.APP_NAME);
            const secret = config.getOrThrow(Env.JWT_SECRET);
            const expiresIn = config.getOrThrow(Env.JWT_EXPIRES_IN);

            return {
              global: true,
              secret,
              signOptions: {
                issuer: name,
                expiresIn,
              },
            };
          },
        }),
      ],

      controllers: [LoginController],

      providers: [
        AuthService,
        AuthUserService,

        DefaultUserService,
        DefaultSessionService,
        ...options.providers,
        {
          provide: APP_GUARD,
          useClass: AuthGuard,
        },
        {
          provide: APP_GUARD,
          useClass: PermissionGuard,
        },
      ],
      exports: [AuthUserService],
    };
  }
}
