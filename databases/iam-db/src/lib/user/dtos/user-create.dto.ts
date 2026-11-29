import { Prop } from '@aenode/prop';

export class UserCreateDto {
  @Prop({ format: 'email', required: true }) username: string;
  @Prop({ format: 'password', required: true }) password: string;
  @Prop({ required: true }) firstName: string;
  @Prop({ required: true }) lastName: string;
  @Prop() middleName?: string;
}
