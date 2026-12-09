import {
  createParamDecorator,
  UnauthorizedException,
  type ExecutionContext,
} from '@nestjs/common';

export const SessionId = createParamDecorator(
  (_data, context: ExecutionContext) => {
    const sessionId = context.switchToHttp().getRequest().auth?.sub;

    if (!sessionId) {
      throw new UnauthorizedException('Session id is not found in request');
    }
    return sessionId;
  },
);
