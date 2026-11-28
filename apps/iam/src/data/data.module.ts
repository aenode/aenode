import { Module } from '@nestjs/common';
import { UserDataModule } from './user/user-data.module.js';

@Module({
  imports: [UserDataModule],
  exports: [UserDataModule],
})
export class DataModule {}
