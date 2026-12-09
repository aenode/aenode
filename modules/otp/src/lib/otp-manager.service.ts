import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { generateSecret, generateURI, NobleCryptoPlugin, verify } from 'otplib';
import { toBuffer, toDataURL } from 'qrcode';
import { OtpEnv } from './env.js';
@Injectable()
export class OtpManagerService {
  constructor(protected readonly configService: ConfigService) {}
  generateSecret(): string {
    return generateSecret({
      length: 30,
      crypto: new NobleCryptoPlugin(),
    });
  }

  toUri(label: string, secret: string): string {
    const issuer = this.configService.get<string>(OtpEnv.APP_NAME, 'unkown');

    return generateURI({
      issuer,
      label,
      secret,
      digits: 6,
      algorithm: 'sha1',
      strategy: 'totp',
      period: 30,
    });
  }

  /**
   * Create qr code image from uri
   *
   * @param uri
   * @returns a Data URI containing a representation of the QR Code image
   */
  async toDataUrl(uri: string): Promise<string> {
    return await toDataURL(uri);
  }

  /**
   * Create buffer from the given {@link uri}
   * @param uri
   * @returns  a Buffer containing a representation of the QR Code image. Only works with png format
   */
  async toBuffer(uri: string): Promise<Buffer> {
    return await toBuffer(uri);
  }

  /**
   * Verify an OTP code
   *
   * Verifies a provided OTP code against the expected value based on the strategy.
   *
   * 'totp': Time-based OTP (default, Google Authenticator compatible)
   * 'hotp': HMAC-based OTP
   * Uses constant-time comparison to prevent timing attacks
   *
   * @param token
   * @param secret
   * @returns
   */
  async verify(token: string, secret: string): Promise<boolean> {
    const result = await verify({ secret, token, epochTolerance: [5, 0] });
    return result.valid;
  }
}
