import { AutowireController, ParamId } from '@aenode/decorator';
import {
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

  findMany(@Query() query: UserFindManyDto) {
    return this.service.findMany(query);
  }

  createOne(@Body() data: UserCreateDto) {
    return this.service.createOne(data);
  }

  async createMany(@Body() data: UserCreateManyDto) {
    const result = await this.service.createMany(data);
    return { count: result.count };
  }

  updateOneById(@ParamId() id: number, @Body() data: UserUpdateDto) {
    return this.service.updateOneById(id, data);
  }

  deleteOneById(@ParamId() id: number) {
    return this.service.softDeleteOneById(id);
  }
}
