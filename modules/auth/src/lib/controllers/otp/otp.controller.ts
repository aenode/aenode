import { Controller, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

import { UserId } from '@aenode/decorator';
import { OtpManagerService } from '@aenode/otp';
import { DefaultUserService } from '../../interfaces/default-user.service.js';

@ApiBearerAuth()
@Controller()
export class OtpController {
  constructor(
    protected readonly userService: DefaultUserService,
    protected readonly otpService: OtpManagerService,
  ) {}

  @ApiOperation({ summary: 'Enable two factor authentication' })
  @Post('enable-2fa')
  async enable2FA(@UserId() userId: number) {
    const secret = this.otpService.generateSecret();
    await this.userService.enable2FA(userId, secret);
    const uri = this.otpService.toUri('auth', secret);
    return await this.otpService.toDataUrl(uri);
  }
}
