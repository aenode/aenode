import { EncryptionService } from '@aenode/encryption';
import type { Prisma } from '@aenode/iam-db/client';
import {
  OtpCreateDto,
  OtpDelegateService,
  OtpUpdateDto,
} from '@aenode/iam-db/nestjs';
import { InjectPrismaDelegate } from '@aenode/prisma';
import { Injectable } from '@nestjs/common';

@Injectable()
export class OtpService extends OtpDelegateService {
  constructor(
    protected readonly encryptionService: EncryptionService,
    @InjectPrismaDelegate('Otp') delegate: Prisma.OtpDelegate,
  ) {
    super(delegate);
  }

  protected override async prepareData<T extends OtpCreateDto | OtpUpdateDto>(
    data: T,
  ): Promise<T> {
    const rdata = { ...data };

    if (rdata.secret !== undefined) {
      rdata.secret = await this.encryptionService.encode(rdata.secret);
    }
    return rdata;
  }

  override async findUniqueOneByUserId(userId: number) {
    const found = await super.findUniqueOneByUserId(userId);
    return {
      ...found,
      secret: found?.secret
        ? this.encryptionService.decode(found?.secret)
        : undefined,
    } as typeof found;
  }
}
