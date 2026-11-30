import { Public } from '@aenode/auth';
import {
    UserCreateDto,
    UserFindManyDto,
    UserReadDto,
    UserUpdateDto,
} from '@aenode/iam-db/nestjs';
import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post,
    Query,
} from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { UserService } from '../../data/index.js';

@Public()
@Controller('user')
export class UserController {
  constructor(protected readonly service: UserService) {}

  @ApiOkResponse({ type: UserReadDto })
  @Get()
  find(@Query() query: UserFindManyDto) {
    return this.service.findMany(query);
  }

  @ApiOkResponse({ type: UserReadDto })
  @Post()
  create(@Body() data: UserCreateDto) {
    return this.service.createOne(data);
  }

  @ApiOkResponse({ type: UserReadDto })
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() data: UserUpdateDto) {
    return this.service.updateOneById(id, data);
  }

  @ApiOkResponse({ type: UserReadDto })
  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.service.softDeleteOneById(id);
  }
}
