import { Order, PropOrderBy } from '@aenode/prop';

export class UserOrderByDto {
  @PropOrderBy() id?: Order;
  @PropOrderBy() uuid?: Order;
  @PropOrderBy() createdAt?: Order;
  @PropOrderBy() updatedAt?: Order;
  @PropOrderBy() isActive?: Order;
  @PropOrderBy() username?: Order;
  @PropOrderBy() firstName?: Order;
  @PropOrderBy() lastName?: Order;
  @PropOrderBy() middleName?: Order;
}
