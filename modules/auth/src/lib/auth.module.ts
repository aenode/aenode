import { OtpManagerModule } from '@aenode/otp';
import {
  Module,
  type DynamicModule,
  type Provider,
  type Type,
} from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { LoginController } from './controllers/login/login.controller.js';
import { LoginService } from './controllers/login/login.service.js';
import { OtpController } from './controllers/otp/otp.controller.js';
import { Env } from './env/env.js';
import { AuthGuard } from './guards/auth.guard.js';
import { PermissionGuard } from './guards/permission.guard.js';
import { DefaultSessionService } from './interfaces/default-session.service.js';
import { DefaultUserService } from './interfaces/default-user.service.js';
import { AuthJwtService } from './services/auth-jwt.service.js';
import { RequestService } from './services/request.service.js';
import { SessionCacheService } from './services/session.cache.service.js';
import { UserCacheService } from './services/user-cache.service.js';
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
  providers: [UserCacheService, SessionCacheService],
  exports: [UserCacheService, SessionCacheService],
})
export class AuthModule {
  static forRoot(options: AuthModuleOptions): DynamicModule {
    return {
      module: AuthModule,
      imports: [
        ...options.imports,
        ConfigModule,
        OtpManagerModule,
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

      controllers: [LoginController, OtpController],

      providers: [
        AuthJwtService,
        UserCacheService,
        SessionCacheService,
        RequestService,

        DefaultUserService,
        DefaultSessionService,
        LoginService,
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
      exports: [UserCacheService],
    };
  }
}
