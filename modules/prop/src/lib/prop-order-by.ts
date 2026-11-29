import { Order } from './dtos/order.js';
import { Prop } from './prop.js';

export function PropOrderBy(): PropertyDecorator {
  return (...args) => {
    Prop({ isIn: [...Order] })(...args);
  };
}
