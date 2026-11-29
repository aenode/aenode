import { Controller, Get } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { UserService } from '../../../data/user/user.service.js';

@ApiBearerAuth()
@Controller('user')
export class UserController {
  constructor(protected readonly userService: UserService) {}

  @Get()
  find() {
    return this.userService.findMany();
  }
}
