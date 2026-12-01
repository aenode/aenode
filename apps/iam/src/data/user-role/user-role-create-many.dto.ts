import { UserRoleCreateDto } from '@aenode/iam-db/nestjs';
import { Prop } from '@aenode/prop';

export class UserRoleCreateManyDto {
  @Prop({ type: () => UserRoleCreateDto }) data: UserRoleCreateDto[];
}
