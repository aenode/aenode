import { OmitType, PartialType } from '@nestjs/swagger';
import { UserCreateDto } from './user-create.dto.js';

export class UserUpdateDto extends OmitType(PartialType(UserCreateDto), [
  'username',
  'uuid',
]) {}
