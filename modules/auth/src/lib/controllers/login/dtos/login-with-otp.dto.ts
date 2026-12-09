import { Prop } from '@aenode/prop';

export class LoginWithOtp {
  @Prop({ required: true, format: 'email' }) username: string;
  @Prop({ required: true }) otp: string;
}
