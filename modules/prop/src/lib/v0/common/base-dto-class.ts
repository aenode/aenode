export type NullablePartial<T> = {
  [K in keyof T]-?: T[K] | null;
};

export class BaseDtoClass<T> {
  constructor(value: NullablePartial<T>) {
    Object.assign(this, value);
  }
}
