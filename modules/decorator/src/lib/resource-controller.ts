import { Controller } from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth } from '@nestjs/swagger';

export function ResourceController(path: string): ClassDecorator {
  return (...args) => {
    [ApiBearerAuth(), ApiCookieAuth(), Controller(path)].forEach((e) =>
      e(...args),
    );
  };
}
