import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { JwtPayload } from '../types/jwt-payload.js';

@Injectable()
export class AuthJwtService {
  constructor(protected readonly jwtService: JwtService) {}

  async sign(payload: JwtPayload): Promise<string> {
    return this.jwtService.signAsync(payload);
  }
  async verifyJwt(token: string): Promise<JwtPayload> {
    return this.jwtService.verifyAsync(token);
  }
}
