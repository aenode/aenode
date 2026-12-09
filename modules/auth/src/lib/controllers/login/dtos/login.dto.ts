import { Prop } from '@aenode/prop';

export class LoginDto {
  @Prop({ required: true, format: 'email' }) username: string;
  @Prop({ required: true, format: 'password' }) password: string;
}
