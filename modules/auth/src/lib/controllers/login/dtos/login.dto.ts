import { Prop } from '@aenode/prop';

export class LoginDto {
  @Prop({ required: true, format: 'email', example: 'aenode+root@proton.me' })
  username: string;
  @Prop({ required: true, format: 'password', example: '!Password123' })
  password: string;
}
