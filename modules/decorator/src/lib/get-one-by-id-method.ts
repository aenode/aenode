import { Get, type Type } from '@nestjs/common';
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { CommonMethod } from './common-method.js';

export function GetOneByIdMethod(responseType: () => Type): MethodDecorator {
  return (...args) => {
    [
      CommonMethod(),
      //
      ApiOperation({ summary: 'Find one by id' }),
      ApiNotFoundResponse({ description: 'Item not found by id' }),
      ApiOkResponse({ type: responseType() }),
      Get(':id'),
    ].forEach((d) => d(...args));
  };
}
