import { SessionId } from '@aenode/decorator';
import { Public } from '@aenode/metadata';
import { Body, Controller, Post, Req, Res } from '@nestjs/common';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import type { Response } from 'express';
import type { AuthRequest } from '../../types/auth-request.js';
import { LoginResponseDto } from './dtos/login-response.dto.js';
import { LoginWithOtp } from './dtos/login-with-otp.dto.js';
import { LoginDto } from './dtos/login.dto.js';
import { MessageDto } from './dtos/message.dto.js';
import { LoginService } from './login.service.js';

@Controller('auth')
export class LoginController {
  constructor(protected readonly loginService: LoginService) {}

  protected finalizeResponse(
    response: Response,
    responseData: LoginResponseDto,
  ) {
    const { token, deviceUuid } = responseData;
    response.status(200);
    response.cookie('authorization', token);
    response.cookie('deviceUuid', deviceUuid);
    response.send({ token, deviceUuid });
  }

  @Public()
  @ApiOperation({ summary: 'Login with username and password' })
  @ApiOkResponse({ type: LoginResponseDto })
  @Post('login')
  async login(
    @Body() body: LoginDto,
    @Req() req: AuthRequest,
    @Res() res: Response,
  ) {
    const { token, deviceUuid } = await this.loginService.login(body, req);
    this.finalizeResponse(res, { token, deviceUuid });
  }

  @Public()
  @ApiOperation({ summary: 'Login with username and password' })
  @ApiOkResponse({ type: LoginResponseDto })
  @Post('login-with-otp')
  async loginWithOtp(
    @Body() body: LoginWithOtp,
    @Req() req: AuthRequest,
    @Res() res: Response,
  ) {
    const { token, deviceUuid } = await this.loginService.loginWithOtp(
      body,
      req,
    );
    this.finalizeResponse(res, { token, deviceUuid });
  }

  @ApiOperation({ summary: 'Logout/Delete the current session' })
  @ApiOkResponse({ type: MessageDto })
  @Post('logout')
  logout(@SessionId() sessionId: number): Promise<MessageDto> {
    return this.loginService.logout(sessionId);
  }

  @Post('logout-all')
  logoutAll(@SessionId() sessionId: number) {
    return this.loginService.logoutAll(sessionId);
  }
}
