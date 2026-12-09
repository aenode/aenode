import { Prop } from '@aenode/prop';

export class LoginResponseDto {
  @Prop() token: string;
  @Prop() deviceUuid: string;
}
