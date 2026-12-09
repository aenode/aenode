import { Get, type Type } from '@nestjs/common';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { CommonMethod } from './common-method.js';

export function GetManyMethod(responseType: () => Type): MethodDecorator {
  return (...args) => {
    [
      CommonMethod(),
      //
      ApiOperation({ summary: 'Query many items' }),
      ApiOkResponse({ type: responseType(), isArray: true }),
      Get(),
    ].forEach((d) => d(...args));
  };
}
