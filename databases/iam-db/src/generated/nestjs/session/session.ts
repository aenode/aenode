import { BaseDtoClass, Prop } from '@aenode/prop';
import * as P from '../common/index.js';

export class SessionReadDto extends BaseDtoClass<SessionReadDto> {
  @Prop({ required: true }) userId?: number;
  @Prop({ required: true }) updatedAt?: Date;
  @Prop({ required: false }) id?: number;
  @Prop({ required: false }) createdAt?: Date;
  @Prop({ required: false }) isActive?: boolean;
  @Prop() ipAddress?: string;
  @Prop() userAgent?: string;
  @Prop({ required: false }) deviceUuid?: string;
}

export class SessionCreateDto extends BaseDtoClass<SessionCreateDto> {
  @Prop({ required: true }) userId: number;
  @Prop({ required: false }) isActive?: boolean;
  @Prop() ipAddress?: string;
  @Prop() userAgent?: string;
}

export class SessionUpdateDto extends BaseDtoClass<SessionUpdateDto> {
  @Prop({ required: true }) userId?: number;
  @Prop({ required: false }) isActive?: boolean;
  @Prop() ipAddress?: string;
  @Prop() userAgent?: string;
}
export class SessionCreateManyDto extends BaseDtoClass<SessionCreateManyDto> {
  @Prop({ type: () => SessionCreateDto }) data: SessionCreateDto[];
}

export class SessionProjectionDto {
  @Prop() userId?: boolean;
  @Prop() updatedAt?: boolean;
  @Prop() id?: boolean;
  @Prop() createdAt?: boolean;
  @Prop() isActive?: boolean;
  @Prop() ipAddress?: boolean;
  @Prop() userAgent?: boolean;
  @Prop() deviceUuid?: boolean;
}

export class SessionWhereDto extends BaseDtoClass<SessionWhereDto> {
  @Prop() userId?: P.NumberFilterDto;
  @Prop() updatedAt?: P.DateFilterDto;
  @Prop() id?: P.NumberFilterDto;
  @Prop() createdAt?: P.DateFilterDto;
  @Prop() isActive?: P.BooleanFilterDto;
  @Prop() ipAddress?: P.StringFilterDto;
  @Prop() userAgent?: P.StringFilterDto;
  @Prop() deviceUuid?: P.StringFilterDto;
}

export class SessionOrderByDto extends BaseDtoClass<SessionOrderByDto> {
  @Prop({ enum: P.Prisma.SortOrder }) userId?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) updatedAt?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) id?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) createdAt?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) isActive?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) ipAddress?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) userAgent?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) deviceUuid?: P.Prisma.SortOrder;
}
export class SessionFindManyDto extends BaseDtoClass<SessionFindManyDto> {
  @Prop({ min: 1, default: 20, example: 20 }) take?: number;
  @Prop({ min: 0, default: 0, example: 0 }) skip?: number;
  @Prop({ example: { orderBy: { id: 'asc' } } }) orderBy?: SessionOrderByDto;
  @Prop({ example: { where: { id: { equals: 1 } } } }) where?: SessionWhereDto;
}

export class SessionDelegateService {
  constructor(public readonly delegate: P.Prisma.SessionDelegate) {}
  async createOne(data: SessionCreateDto) {
    data = await this.prepareData(data);
    return await this.delegate.create({ data });
  }
  async createMany(data: SessionCreateManyDto) {
    data.data = await Promise.all(data.data.map((d) => this.prepareData(d)));
    return await this.delegate.createMany({ data: data.data });
  }
  async findUniqueOneById(id: number) {
    return await this.delegate.findUnique({
      where: { id, isActive: true },
      include: this.include,
    });
  }
  async findFirstOneByIpAddress(ipAddress: string) {
    return await this.delegate.findFirst({
      where: { ipAddress, isActive: true },
      include: this.include,
    });
  }
  async findFirstOneByUserAgent(userAgent: string) {
    return await this.delegate.findFirst({
      where: { userAgent, isActive: true },
      include: this.include,
    });
  }
  async findFirstOneByDeviceUuid(deviceUuid: string) {
    return await this.delegate.findFirst({
      where: { deviceUuid, isActive: true },
      include: this.include,
    });
  }
  async findFirstOneByUserId(userId: number) {
    return await this.delegate.findFirst({
      where: { userId, isActive: true },
      include: this.include,
    });
  }
  async findMany(query?: SessionFindManyDto) {
    return await this.delegate.findMany({ ...query, include: this.include });
  }
  async updateOneById(id: number, data: SessionUpdateDto) {
    data = await this.prepareData(data);
    return await this.delegate.update({
      where: { id, isActive: true },
      data,
      include: this.include,
    });
  }
  async recoverOneById(id: number) {
    return await this.delegate.update({
      where: { id, isActive: false },
      data: { isActive: true },
      include: this.include,
    });
  }

  async softDeleteOneById(id: number) {
    return await this.delegate.update({
      where: { id, isActive: true },
      data: { isActive: false },
      select: { id: true },
    });
  }

  async hardDeleteOneById(id: number) {
    return await this.delegate.delete({ where: { id }, select: { id: true } });
  }
  get include() {
    return {} satisfies P.Prisma.SessionInclude;
  }
  protected async prepareData<T extends SessionCreateDto | SessionUpdateDto>(
    data: T,
  ): Promise<T> {
    return data;
  }

  protected async prepareQuery<T extends SessionFindManyDto>(
    query: T | undefined,
  ): Promise<T | undefined> {
    return query;
  }
  protected async prepareListResult<T>(items: T[]) {
    return items;
  }
  protected async prepareOneResult<T>(item: T) {
    return item;
  }
}
