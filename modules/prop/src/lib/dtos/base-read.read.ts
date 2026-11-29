import { Prop } from '../prop.js';

export class BaseReadDto {
  @Prop() id: number;
  @Prop() createdAt: Date;
  @Prop() updatedAt: Date;
  @Prop() isActive: boolean;
}
