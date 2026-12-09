import { Patch, type Type } from '@nestjs/common';
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { CommonMethod } from './common-method.js';

export function PatchOneByIdMethod(responseType: () => Type): MethodDecorator {
  return (...args) => {
    [
      CommonMethod(),
      //
      ApiOperation({ summary: 'Update one by id' }),
      ApiNotFoundResponse({ description: 'Item not found by id' }),
      ApiOkResponse({ type: responseType() }),
      Patch(':id'),
    ].forEach((d) => d(...args));
  };
}
