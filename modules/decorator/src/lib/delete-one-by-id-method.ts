import { Delete, type Type } from '@nestjs/common';
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { CommonMethod } from './common-method.js';

export function DeleteOneByIdMethod(responseType: () => Type): MethodDecorator {
  return (...args) => {
    [
      CommonMethod(),
      //
      ApiOperation({ summary: 'Delete one by id' }),
      ApiNotFoundResponse({ description: 'Item not found by id' }),
      ApiOkResponse({ type: responseType() }),
      Delete(':id'),
    ].forEach((d) => d(...args));
  };
}
