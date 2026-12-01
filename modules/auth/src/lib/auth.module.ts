import { Module, type DynamicModule } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { Env } from './env/env.js';
import { AuthGuard } from './guards/auth.guard.js';
import { PermissionGuard } from './guards/permission.guard.js';
import { AuthUserService } from './services/auth-user.service.js';

@Module({
  providers: [AuthUserService],
  exports: [AuthUserService],
})
export class AuthModule {
  static forRoot(): DynamicModule {
    return {
      module: AuthModule,
      imports: [
        ConfigModule,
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
      providers: [
        AuthUserService,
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
