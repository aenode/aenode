import { AutowireController, UserId } from '@aenode/decorator';
import { SessionFindManyDto, SessionReadDto } from '@aenode/iam-db/nestjs';
import { Query } from '@nestjs/common';
import { SessionService } from '../../data/index.js';

@AutowireController('sessions', {
  responseType() {
    return SessionReadDto;
  },
})
export class SessionController {
  constructor(protected readonly service: SessionService) {}

  findMany(@Query() query: SessionFindManyDto, @UserId() userId: number) {
    query.where = { ...query.where, userId: { equals: userId } };
    return this.service.findMany(query);
  }
}
