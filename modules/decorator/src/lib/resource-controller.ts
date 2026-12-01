import { Controller } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';

export function ResourceController(path: string): ClassDecorator {
  return (...args) => {
    [ApiBearerAuth(), Controller(path)].forEach((e) => e(...args));
  };
}
