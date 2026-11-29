import type { Prisma } from '@aenode/iam-db/client';
import { BaseReadDto, Prop } from '@aenode/prop';

export class RoleDto extends BaseReadDto implements Prisma.RoleModel {
  @Prop() name: string;
}
