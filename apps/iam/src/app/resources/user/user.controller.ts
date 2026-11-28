import { Controller, Get } from '@nestjs/common';
import { UserService } from '../../../data/user/user.service.js';

@Controller('user')
export class UserController {
  constructor(protected readonly userService: UserService) {}

  @Get()
  find() {
    return this.userService.findMany();
  }
}
