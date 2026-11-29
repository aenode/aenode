import { Prop } from '../prop.js';

export class StringFilterDto {
  @Prop() equals?: string;
  @Prop() lt?: string;
  @Prop() lte?: string;
  @Prop() gt?: string;
  @Prop() gte?: string;
  @Prop() contains?: string;
  @Prop() startsWith?: string;
  @Prop() endsWith?: string;
  @Prop({ type: () => String }) in?: string[];
  @Prop({ type: () => String }) notIn?: string[];
  @Prop({ type: () => StringFilterDto }) not?: StringFilterDto;
}

export class NumberFilterDto {
  @Prop() equals?: number;
  @Prop() lt?: number;
  @Prop() lte?: number;
  @Prop() gt?: number;
  @Prop() gte?: number;
  @Prop({ type: () => Number }) in?: number[];
  @Prop({ type: () => Number }) notIn?: number[];
  @Prop({ type: () => NumberFilterDto }) not?: NumberFilterDto;
}
export class BooleanFilterDto {
  @Prop() equals?: boolean;
  @Prop() not?: boolean;
}
export class StringListFilterDto {
  @Prop() has?: string;
  @Prop({ type: () => String }) equals?: string[];
  @Prop({ type: () => String }) hasEvery?: string[];
  @Prop({ type: () => String }) hasSome?: string[];
  @Prop() isEmpty?: boolean;
}

export class NumberListFilterDto {
  @Prop() has?: number;
  @Prop({ type: () => Number }) equals?: number[];
  @Prop({ type: () => Number }) hasEvery?: number[];
  @Prop({ type: () => Number }) hasSome?: number[];
  @Prop() isEmpty?: boolean;
}

export class JSONFilterDto {
  @Prop({ required: true }) path?: string[];
  @Prop() string_contains?: string;
  @Prop() string_starts_with?: string;
  @Prop() string_ends_with?: string;
  @Prop() array_starts_with?: string;
  @Prop() array_ends_with?: string;
  @Prop() array_contains?: string;
}
