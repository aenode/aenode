import { Module } from '@nestjs/common';
import { SessionModule } from './session/session.module.js';
import { UserModule } from './user/user.module.js';

@Module({
  imports: [UserModule, SessionModule],
})
export class ApiModule {}
