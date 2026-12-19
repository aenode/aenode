export type ColumnOptions = {};

export class Column {
  constructor(
    protected readonly columnName: string,
    protected readonly options: ColumnOptions,
  ) {}
}
