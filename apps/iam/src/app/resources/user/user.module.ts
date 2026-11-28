import { Module } from '@nestjs/common';
import { UserDataModule } from '../../../data/user/user-data.module.js';
import { UserController } from './user.controller.js';

@Module({
  imports: [UserDataModule],
  controllers: [UserController],
})
export class UserModule {}
