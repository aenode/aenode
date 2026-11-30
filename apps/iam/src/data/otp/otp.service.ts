import type { Prisma } from '@aenode/iam-db/client';
import { OtpDelegateService } from '@aenode/iam-db/nestjs';
import { InjectPrismaDelegate } from '@aenode/prisma';
import { Injectable } from '@nestjs/common';

@Injectable()
export class OtpService extends OtpDelegateService {
  constructor(@InjectPrismaDelegate('Otp') delegate: Prisma.OtpDelegate) {
    super(delegate);
  }
}
