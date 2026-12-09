import type { Type } from '@nestjs/common';
import { DeleteOneByIdMethod } from './delete-one-by-id-method.js';
import { GetManyMethod } from './get-many-method.js';
import { GetOneByIdMethod } from './get-one-by-id-method.js';
import { PatchOneByIdMethod } from './patch-one-by-id-method.js';
import { PostManyMethod } from './post-many-method.js';
import { PostOneMethod } from './post-one-method.js';
import { ResourceController } from './resource-controller.js';

export type AutowireOptions = {
  responseType: () => Type;
  createOneResponseType?: () => Type;
  createManyResponseType?: () => Type;
  updateOneResponseType?: () => Type;
  updateManyResponseType?: () => Type;
  deleteOneResponseType?: () => Type;
};
export function AutowireController(
  path: string,
  options: AutowireOptions,
): ClassDecorator {
  return (...args) => {
    options.createOneResponseType ??= options.responseType;
    options.updateOneResponseType ??= options.createOneResponseType;
    options.updateManyResponseType ??= options.updateOneResponseType;
    options.deleteOneResponseType ??= options.responseType;
    options.createManyResponseType ??= options.createOneResponseType;

    ResourceController(path)(...args);

    const methods = Object.getOwnPropertyNames(args[0].prototype);

    for (const methodName of methods) {
      const descriptor = Object.getOwnPropertyDescriptor(
        args[0].prototype,
        methodName,
      );

      const margs = [
        args[0],
        methodName,
        descriptor,
      ] as Parameters<MethodDecorator>;

      if (!descriptor) throw new Error(`No descriptor for ${methodName}`);

      if (methodName === 'findMany') {
        GetManyMethod(options.responseType)(...margs);
      } else if (methodName === 'findOneById') {
        GetOneByIdMethod(options.responseType)(...margs);
      } else if (methodName === 'createOne') {
        PostOneMethod(options.createOneResponseType)(...margs);
      } else if (methodName === 'createMany') {
        PostManyMethod(options.createManyResponseType)(...margs);
      } else if (methodName === 'updateOneById') {
        PatchOneByIdMethod(options.updateOneResponseType)(...margs);
      } else if (methodName === 'deleteOneById') {
        DeleteOneByIdMethod(options.deleteOneResponseType)(...margs);
      }
    }
  };
}
