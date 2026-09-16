import type { ApiPropertyOptions } from '@nestjs/swagger';
import { v4, v7 } from 'uuid';
import type { PropOptions } from './prop-options.js';

export function toApiPropertyOptions(
  options: PropOptions,
  ...args: Parameters<PropertyDecorator>
): ApiPropertyOptions {
  const inferedType = Reflect.getMetadata('design:type', ...args);

  const isArrayType = inferedType === Array;

  const apiOptions: ApiPropertyOptions = {
    required: options.required === true,
    nullable: options.required !== true,
    minimum: options.max,
    maximum: options.max,
    minLength: options.minLength,
    maxLength: options.maxLength,
    isArray: isArrayType,
    enum: options.enum,
    minItems: options.minItems,
    maxItems: options.maxItems,
    example: options.example,
    examples: options.examples,
    description: options.description,
    default: options.default ?? options.defaultValue ?? null,
  };

  if (isArrayType === true) {
    if (!options.type && !options.enum) {
      throw new Error(
        'Array property must provide type, enum, or isIn option!',
      );
    }

    apiOptions.type = options.type;
  }

  if (inferedType === String) {
    if (apiOptions.format === 'password') {
      apiOptions.example ??= '!Password123';
    } else if (apiOptions.format === 'email') {
      apiOptions.example ??= 'root@gmail.com';
    } else if (apiOptions.format === 'uuid' || apiOptions.format === 'uuid4') {
      apiOptions.example ??= v4();
    } else if (apiOptions.format === 'uuid7') {
      apiOptions.example ??= v7();
    } else if (apiOptions.format === 'integer') {
      apiOptions.example ??= '100';
    } else if (options.format === 'ip4') {
      apiOptions.example ??= '192.168.66.66';
    } else if (options.format === 'json') {
      apiOptions.example ??= '{"value":"some"}';
    } else {
      apiOptions.example ??= 'Example';
    }
  } else if (inferedType === Boolean) {
    apiOptions.example ??= true;
  } else if (inferedType === Date) {
    apiOptions.example ??= new Date().toISOString();
  } else if (inferedType === Number) {
    const max = apiOptions.maximum ?? 100;

    apiOptions.example ??= max - 1;
  } else if (inferedType === Array) {
    apiOptions.example ??= [];
  }

  return apiOptions;
}
