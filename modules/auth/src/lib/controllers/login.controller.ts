import { Public } from '@aenode/metadata';
import { Body, Controller, Post, Req, Res } from '@nestjs/common';
import type { Response } from 'express';
import { LoginDto } from '../dtos/login.dto.js';
import { AuthService } from '../services/auth.service.js';
import type { AuthRequest } from '../types/auth-request.js';

@Public()
@Controller('auth')
export class LoginController {
  constructor(protected readonly authService: AuthService) {}

  @Post('login')
  async login(
    @Body() body: LoginDto,
    @Req() req: AuthRequest,
    @Res() res: Response,
  ) {
    const { token, deviceUuid } = await this.authService.login(body, req);

    res.cookie('authorization', token);
    res.cookie('deviceUuid', deviceUuid);
    res.send({ token, deviceUuid });
  }
}
