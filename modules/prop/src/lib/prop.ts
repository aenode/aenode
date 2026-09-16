import { ApiProperty } from '@nestjs/swagger';
import type { PropOptions } from './prop-options.js';
import { PropValidation } from './prop-validation.js';
import { toApiPropertyOptions } from './to-api-property-optionts.js';

export function Prop(options?: PropOptions): PropertyDecorator {
  return (...args) => {
    options ??= {};
    const apiPropertyOptions = toApiPropertyOptions(options, ...args);

    PropValidation(options)(...args);
    ApiProperty(apiPropertyOptions)(...args);
  };
}
