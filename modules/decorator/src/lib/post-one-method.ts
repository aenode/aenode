import { Post, type Type } from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { CommonMethod } from './common-method.js';

export function PostOneMethod(responseType: () => Type): MethodDecorator {
  return (...args) => {
    [
      CommonMethod(),
      //
      ApiOperation({ summary: 'Create one item' }),
      ApiCreatedResponse({ type: responseType }),
      Post(),
    ].forEach((d) => d(...args));
  };
}
