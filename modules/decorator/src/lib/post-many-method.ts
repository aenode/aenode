import { Post, type Type } from '@nestjs/common';
import { ApiCreatedResponse, ApiOperation } from '@nestjs/swagger';
import { CommonMethod } from './common-method.js';

export function PostManyMethod(responseType: () => Type): MethodDecorator {
  return (...args) => {
    [
      CommonMethod(),
      //
      ApiOperation({ summary: 'Crate many items' }),
      ApiCreatedResponse({ type: responseType(), isArray: true }),
      Post('many'),
    ].forEach((d) => d(...args));
  };
}
