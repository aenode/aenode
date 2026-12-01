import {
    ApiBadRequestResponse,
    ApiUnauthorizedResponse,
} from '@nestjs/swagger';

export function CommonMethod(): MethodDecorator {
  return (...args) => {
    [ApiUnauthorizedResponse(), ApiBadRequestResponse()].forEach((e) =>
      e(...args),
    );
  };
}
