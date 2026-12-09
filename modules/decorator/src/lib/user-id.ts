import {
    createParamDecorator,
    UnauthorizedException,
    type ExecutionContext,
} from '@nestjs/common';

export const UserId = createParamDecorator(
  (_data, context: ExecutionContext) => {
    const userId = context.switchToHttp().getRequest().user?.id;

    if (!userId) {
      throw new UnauthorizedException('User id is not found in request');
    }
    return userId;
  },
);
