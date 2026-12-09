import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { OtpManagerService } from './otp-manager.service.js';

@Module({
  imports: [ConfigModule],
  providers: [OtpManagerService],
  exports: [OtpManagerService],
})
export class OtpManagerModule {}
