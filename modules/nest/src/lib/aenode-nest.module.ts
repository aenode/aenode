import { Module } from '@nestjs/common';
import { AenodeNestService } from './aenode-nest.service.js';

@Module({
  providers: [AenodeNestService],
  exports: [AenodeNestService],
})
export class AenodeNestModule {}
