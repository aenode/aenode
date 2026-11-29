import {
    JSONFilterDto,
    Prop,
    StringFilterDto,
    StringListFilterDto,
} from '@aenode/prop';

export class UserWhereDto {
  @Prop({ type: () => StringFilterDto }) username?: StringFilterDto;
  @Prop({ type: () => StringFilterDto }) firstName?: StringFilterDto;
  @Prop({ type: () => StringFilterDto }) lastName?: StringFilterDto;
  @Prop({ type: () => StringFilterDto }) middleName?: StringFilterDto;
  @Prop({ type: () => StringListFilterDto }) tags?: StringListFilterDto;
  @Prop({ type: () => JSONFilterDto }) notes?: JSONFilterDto;
}
