import { Module } from '@nestjs/common';
import { AenodeNestMetaService } from './aenode-nest-meta.service.js';

@Module({
  providers: [AenodeNestMetaService],
  exports: [AenodeNestMetaService],
})
export class AenodeNestMetaModule {}
