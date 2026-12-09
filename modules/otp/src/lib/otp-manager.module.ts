import { Module } from '@nestjs/common';
import { OtpManagerService } from './otp-manager.service.js';

@Module({
  providers: [OtpManagerService],
  exports: [OtpManagerService],
})
export class OtpManagerModule {}
