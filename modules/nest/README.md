# @aenode/nest

[![npm version](https://img.shields.io/npm/v/@aenode/nest)](https://www.npmjs.com/package/@aenode/nest)
[![downloads](https://img.shields.io/npm/dm/@aenode/nest)](https://www.npmjs.com/package/@aenode/nest)
[![license](https://img.shields.io/npm/l/@aenode/nest)](./LICENSE)

Nestjs decorators

[Documentation](https://aenode.github.io/aenode/modules/nest)

## Installation

```bash
bun add @aenode/nest
```

```bash
pnpm add @aenode/nest
```

## Usage

```ts
import {
  DeleteOneById,
  DeviceId,
  GetMany,
  GetOneById,
  ParamId,
  PatchOneById,
  PostOne,
  Rest,
  UserId,
} from '@aenode/nest';

@Rest('samples')
export class SampleController {
  @PostOne()
  createOne() {
    return {};
  }
  @GetMany()
  findMany() {
    return [];
  }

  @GetOneById()
  findOneById(@ParamId() id: number) {
    return { id };
  }
  @PatchOneById()
  updateOneById(@ParamId() id: number) {
    return { id };
  }

  @DeleteOneById()
  deleteOneById(@ParamId() id: number, @UserId() userId: number, @DeviceId() deviceId: number) {
    return { id, userId, deviceId };
  }
}
```

## Features

| name                        | Description           |
| --------------------------- | --------------------- |
| - [ ] add feature name here | - [] add feature here |

## Funding

Support the project through [Cash App](https://cash.app/$puqlib).

## Contact

[Ahmet Emrebas] (aenode+aenode@proton.me)

## License

See the license file
