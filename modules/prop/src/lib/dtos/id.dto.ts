import { Prop } from '../prop.js';

export class IDDto {
  @Prop({ required: true, min: 1 }) id: number;
}

export class UUI4DDto {
  @Prop({ required: true, format: 'uuid4' }) uuid: string;
}

export class UUID7Dto {
  @Prop({ required: true, format: 'uuid7' }) uuid: string;
}
