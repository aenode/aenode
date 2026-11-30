import { Module, type DynamicModule } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { AuthGuard } from './guards/auth.guard.js';
import { PermissionGuard } from './guards/permission.guard.js';
import { AuthUserService } from './services/auth-user.service.js';

export const JWT_SECRET = 'JWT_SECRET';
export const JWT_EXPIRES_IN = 'JWT_EXPIRES_IN';

@Module({
  providers: [AuthUserService],
  exports: [AuthUserService],
})
export class AuthModule {
  static forRoot(): DynamicModule {
    return {
      module: AuthModule,

      imports: [
        JwtModule.registerAsync({
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory(config: ConfigService) {
            const secret = config.getOrThrow(JWT_SECRET);
            const expiresIn = config.getOrThrow(JWT_EXPIRES_IN);

            return {
              global: true,
              secret,
              signOptions: {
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
