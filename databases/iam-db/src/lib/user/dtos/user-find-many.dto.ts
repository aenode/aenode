import { Prop } from '@aenode/prop';
import { UserOrderByDto } from './user-order-by.dto.js';
import { UserWhereDto } from './user-where.dto.js';

export class UserFindManyDto {
  @Prop({ default: 20, min: 1, format: 'integer' }) take?: number;
  @Prop({ default: 0, min: 0, format: 'integer' }) skip?: number;
  @Prop({ type: () => UserWhereDto }) where?: UserWhereDto;
  @Prop({ type: () => UserOrderByDto }) orderBy?: UserOrderByDto;
}
