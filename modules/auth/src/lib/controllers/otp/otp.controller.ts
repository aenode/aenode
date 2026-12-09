import { Controller, Header, Post, StreamableFile } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOperation,
} from '@nestjs/swagger';

import { UserId } from '@aenode/decorator';
import { OtpManagerService } from '@aenode/otp';
import { DefaultUserService } from '../../interfaces/default-user.service.js';
import { UserCacheService } from '../../services/user-cache.service.js';

@ApiBearerAuth()
@Controller()
export class OtpController {
  constructor(
    protected readonly userService: DefaultUserService,
    protected readonly userCache: UserCacheService,
    protected readonly otpService: OtpManagerService,
  ) {}

  @ApiOperation({ summary: 'Enable two factor authentication' })
  @ApiCreatedResponse({
    description: 'QR code as a PNG image',
    content: {
      'image/png': {
        schema: { type: 'string', format: 'binary' },
      },
    },
  })
  @Header('Content-Type', 'image/png')
  @Header('Cache-Control', 'no-store')
  @Post('enable-2fa')
  async enable2FA(@UserId() userId: number) {
    const otpSecret = this.otpService.generateSecret();
    await this.userService.enable2FA(userId, otpSecret);
    this.userCache.update(userId, { otpSecret });
    const uri = this.otpService.toUri('auth', otpSecret);
    const dataUrl = await this.otpService.toDataUrl(uri);

    const base64 = dataUrl.slice(dataUrl.indexOf(',') + 1);
    return new StreamableFile(Buffer.from(base64, 'base64'), {
      type: 'image/png',
    });
  }
}
