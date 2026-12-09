import {
  createParamDecorator,
  UnauthorizedException,
  type ExecutionContext,
} from '@nestjs/common';
import type { Request } from 'express';

/**
 * Get the device-uuid from headers['x-device-uuid'] or from cookies['deviceUuid']
 */
export const DeviceUuid = createParamDecorator(
  (_data, context: ExecutionContext) => {
    const req = context.switchToHttp().getRequest<Request>();
    const deviceUuid =
      req.headers['x-device-uuid'] ?? req.cookies?.['deviceUuid'];

    if (!deviceUuid) {
      throw new UnauthorizedException('User id is not found in request');
    }
    return deviceUuid;
  },
);
