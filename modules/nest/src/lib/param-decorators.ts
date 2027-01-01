import { createParamDecorator, Param, ParseIntPipe, ParseUUIDPipe } from '@nestjs/common';

export function ParamId(): ParameterDecorator {
  return (...args) => {
    Param('id', ParseIntPipe)(...args);
  };
}

export function ParamUuid(): ParameterDecorator {
  return (...args) => {
    Param('id', ParseUUIDPipe)(...args);
  };
}

export const UserId = createParamDecorator((_, context) => {
  return context.switchToHttp().getRequest<any>()?.session?.userId;
});

export const SessionId = createParamDecorator((_, context) => {
  return context.switchToHttp().getRequest<any>()?.session?.id;
});

export const DeviceId = createParamDecorator((_, context) => {
  return context.switchToHttp().getRequest<any>()?.session?.deviceId;
});
