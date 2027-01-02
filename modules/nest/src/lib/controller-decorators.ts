import { Controller, Delete, Get, Patch, Post, type Type } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCookieAuth,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiServiceUnavailableResponse,
} from '@nestjs/swagger';

export type RestOptions = {};
export function Rest(path: string): ClassDecorator {
  return (...args) => {
    Controller(path)(...args);
    ApiCookieAuth()(...args);
    ApiBearerAuth()(...args);
  };
}

export function method(...methodDecorators: MethodDecorator[]): MethodDecorator {
  return (...args) => {
    [
      ApiBadRequestResponse({ description: 'Input validation error' }),
      ApiInternalServerErrorResponse({ description: 'Internal error exception' }),
      ApiServiceUnavailableResponse({ description: 'Temporarily unavailable' }),
      ...methodDecorators,
    ].forEach((d) => d(...args));
  };
}
export function GetOneById(type?: Type): MethodDecorator {
  return (...args) => {
    method(
      ApiOkResponse({ type, description: 'Ok' }),
      ApiNotFoundResponse({ schema: { properties: { message: { type: 'string' } } } }),
      ApiOperation({ summary: 'Get one by id' }),
      Get(':id'),
    )(...args);
  };
}

export function GetMany(type?: Type): MethodDecorator {
  return (...args) => {
    method(
      ApiOkResponse({ type, isArray: true, description: 'Ok' }),
      ApiOperation({ summary: 'Get many' }),
      Get(),
    )(...args);
  };
}

export function PostOne(type?: Type): MethodDecorator {
  return (...args) => {
    method(ApiCreatedResponse({ type }), ApiOperation({ summary: 'Create one' }), Post())(...args);
  };
}

export function PatchOneById(type?: Type): MethodDecorator {
  return (...args) => {
    method(
      ApiOkResponse({ type, description: 'Ok' }),
      ApiNotFoundResponse({ description: 'Not Found' }),
      ApiOperation({ summary: 'Update one by id' }),
      Patch(':id'),
    )(...args);
  };
}

export function DeleteOneById(type?: Type): MethodDecorator {
  return (...args) => {
    method(
      ApiOkResponse({ type, description: 'Ok' }),
      ApiNotFoundResponse({ description: 'Not Found' }),
      ApiOperation({ summary: 'Delete one by id' }),
      Delete(':id'),
    )(...args);
  };
}
