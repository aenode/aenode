import { Public } from '@aenode/auth';
import { UserFindManyDto } from '@aenode/iam-db/nestjs';
import { UserService } from '@aenode/iam/data';
import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';

@Public()
@Controller('user')
export class UserController {
  constructor(protected readonly userService: UserService) {}

  @Get()
  find(@Query() query: UserFindManyDto) {
    return this.userService.findMany(query);
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.userService.findUniqueOneById(id);
  }
}
