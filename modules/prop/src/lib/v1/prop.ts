import type { NoneRelationModelField } from '@aenode/schema';
import { isDefined } from 'class-validator';

export type PropOptions = Partial<NoneRelationModelField> & { isArray?: never };

export type PropStringOptions = PropOptions & { type?: 'string' };
export type PropNumberOptions = PropOptions & { type?: 'number' };
export type PropBooleanOptions = PropOptions & { type?: 'boolean' };
export type PropDateOptions = PropOptions & { type?: 'date' };
export type PropBufferOptions = PropOptions & { type?: 'buffer' };
export type PropEnumOptions = PropOptions & { type?: 'enum' };
export type PropJsonOptions = PropOptions & { type?: 'json' };
export type PropObjectOptions = PropOptions & { type?: 'object' };

export function PropString(options?: PropStringOptions): PropertyDecorator {
  return (...args) => {
    return [args, options];
  };
}

export function PropNumber(options?: PropNumberOptions): PropertyDecorator {
  return (...args) => {
    return [args, options];
  };
}

export function PropBoolean(options?: PropBooleanOptions): PropertyDecorator {
  return (...args) => {
    return [args, options];
  };
}

export function PropDate(options?: PropDateOptions): PropertyDecorator {
  return (...args) => {
    return [args, options];
  };
}

export function PropBuffer(options?: PropBufferOptions): PropertyDecorator {
  return (...args) => {
    return [args, options];
  };
}

export function PropEnum(options?: PropEnumOptions): PropertyDecorator {
  return (...args) => {
    return [args, options];
  };
}

export function PropJson(options?: PropJsonOptions): PropertyDecorator {
  return (...args) => {
    return [args, options];
  };
}

export function PropObject(options?: PropObjectOptions): PropertyDecorator {
  return (...args) => {
    return [args, options];
  };
}

export function Prop(options?: PropOptions): PropertyDecorator {
  options ??= {};

  return (...args) => {
    const inferedType = Reflect.getMetadata('design:type', ...args);
    const isArrayType = inferedType === Array;

    if (isArrayType) {
      if (!isDefined(options.type)) {
        throw new Error('type is required for array properties');
      }
    }

    const { type } = options;

    if (type)
      switch (type) {
        case 'string': {
          PropString(options)(...args);
          break;
        }
        case 'number': {
          PropNumber(options)(...args);
          break;
        }
        case 'boolean': {
          PropBoolean(options)(...args);
          break;
        }
        case 'date': {
          PropDate(options)(...args);
          break;
        }
        case 'buffer': {
          PropBuffer(options)(...args);
          break;
        }
        case 'enum': {
          PropEnum(options)(...args);
          break;
        }
        case 'object': {
          PropObject(options)(...args);
          break;
        }
        case 'json': {
          PropJson(options)(...args);
          break;
        }
      }
  };
}
