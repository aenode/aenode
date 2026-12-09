import { AutowireController, ParamId } from '@aenode/decorator';
import {
  Prisma,
  UserCreateDto,
  UserCreateManyDto,
  UserFindManyDto,
  UserReadDto,
  UserUpdateDto,
} from '@aenode/iam-db/nestjs';
import { UserService } from '@aenode/iam/data';
import { Body, Query } from '@nestjs/common';

@AutowireController('user', {
  responseType: () => UserReadDto,
})
export class UserController {
  constructor(protected readonly service: UserService) {}

  findOneById(@ParamId() id: number) {
    return this.service.findUniqueOneById(id);
  }

  findMany(@Query() query: UserFindManyDto) {
    return this.service.findMany(query);
  }

  createOne(@Body() data: UserCreateDto) {
    return this.service.createOne(data);
  }

  createMany(@Body() data: UserCreateManyDto): Promise<Prisma.BatchPayload> {
    return this.service.createMany(data);
  }

  updateOneById(@ParamId() id: number, @Body() data: UserUpdateDto) {
    return this.service.updateOneById(id, data);
  }

  deleteOneById(@ParamId() id: number) {
    return this.service.softDeleteOneById(id);
  }
}
