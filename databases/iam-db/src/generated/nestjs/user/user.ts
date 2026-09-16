import { BaseDtoClass, Prop } from '@aenode/prop';
import * as P from '../common/index.js';

export class UserReadDto extends BaseDtoClass<UserReadDto> {
  @Prop({ example: 'Root', required: true }) lastName?: string;
  @Prop({ example: 'Super', required: true }) firstName?: string;
  @Prop({ example: '!Password123', required: true, format: 'password' })
  password?: string;
  @Prop({ example: 'root@gmail.com', required: true, format: 'email' })
  username?: string;
  @Prop({ required: true }) updatedAt?: Date;
  @Prop({ required: false }) id?: number;
  @Prop({ required: false }) uuid?: string;
  @Prop({ required: false }) createdAt?: Date;
  @Prop({ required: false }) isActive?: boolean;
  @Prop() middleName?: string;
  @Prop({ required: false, type: String }) tags?: string[];
  @Prop() notes?: string;
  @Prop() otpSecret?: string;
}

export class UserCreateDto extends BaseDtoClass<UserCreateDto> {
  @Prop({ example: 'Root', required: true }) lastName: string;
  @Prop({ example: 'Super', required: true }) firstName: string;
  @Prop({ example: '!Password123', required: true, format: 'password' })
  password: string;
  @Prop({ example: 'root@gmail.com', required: true, format: 'email' })
  username: string;
  @Prop({ required: false }) isActive?: boolean;
  @Prop() middleName?: string;
  @Prop({ required: false, type: String }) tags?: string[];
  @Prop() notes?: string;
  @Prop() otpSecret?: string;
}

export class UserUpdateDto extends BaseDtoClass<UserUpdateDto> {
  @Prop({ example: 'Root', required: true }) lastName?: string;
  @Prop({ example: 'Super', required: true }) firstName?: string;
  @Prop({ example: '!Password123', required: true, format: 'password' })
  password?: string;
  @Prop({ example: 'root@gmail.com', required: true, format: 'email' })
  username?: string;
  @Prop({ required: false }) isActive?: boolean;
  @Prop() middleName?: string;
  @Prop({ required: false, type: String }) tags?: string[];
  @Prop() notes?: string;
  @Prop() otpSecret?: string;
}
export class UserCreateManyDto extends BaseDtoClass<UserCreateManyDto> {
  @Prop({ type: () => UserCreateDto }) data: UserCreateDto[];
}

export class UserProjectionDto {
  @Prop() lastName?: boolean;
  @Prop() firstName?: boolean;
  @Prop() password?: boolean;
  @Prop() username?: boolean;
  @Prop() updatedAt?: boolean;
  @Prop() id?: boolean;
  @Prop() uuid?: boolean;
  @Prop() createdAt?: boolean;
  @Prop() isActive?: boolean;
  @Prop() middleName?: boolean;
  @Prop() tags?: boolean;
  @Prop() notes?: boolean;
  @Prop() otpSecret?: boolean;
}

export class UserWhereDto extends BaseDtoClass<UserWhereDto> {
  @Prop() lastName?: P.StringFilterDto;
  @Prop() firstName?: P.StringFilterDto;
  @Prop() password?: P.StringFilterDto;
  @Prop() username?: P.StringFilterDto;
  @Prop() updatedAt?: P.DateFilterDto;
  @Prop() id?: P.NumberFilterDto;
  @Prop() uuid?: P.StringFilterDto;
  @Prop() createdAt?: P.DateFilterDto;
  @Prop() isActive?: P.BooleanFilterDto;
  @Prop() middleName?: P.StringFilterDto;
  @Prop() tags?: P.ArrayStringFilterDto;
  @Prop() notes?: P.JSONFilterDto;
  @Prop() otpSecret?: P.StringFilterDto;
}

export class UserOrderByDto extends BaseDtoClass<UserOrderByDto> {
  @Prop({ enum: P.Prisma.SortOrder }) lastName?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) firstName?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) password?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) username?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) updatedAt?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) id?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) uuid?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) createdAt?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) isActive?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) middleName?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) tags?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) notes?: P.Prisma.SortOrder;
  @Prop({ enum: P.Prisma.SortOrder }) otpSecret?: P.Prisma.SortOrder;
}
export class UserFindManyDto extends BaseDtoClass<UserFindManyDto> {
  @Prop({ min: 1, default: 20, example: 20 }) take?: number;
  @Prop({ min: 0, default: 0, example: 0 }) skip?: number;
  @Prop({ example: { orderBy: { id: 'asc' } } }) orderBy?: UserOrderByDto;
  @Prop({ example: { where: { id: { equals: 1 } } } }) where?: UserWhereDto;
}

export class UserDelegateService {
  constructor(public readonly delegate: P.Prisma.UserDelegate) {}
  async createOne(data: UserCreateDto) {
    data = await this.prepareData(data);
    return await this.delegate.create({ data });
  }
  async createMany(data: UserCreateManyDto) {
    data.data = await Promise.all(data.data.map((d) => this.prepareData(d)));
    return await this.delegate.createMany({ data: data.data });
  }
  async upsertOneByUsername(data: UserCreateDto) {
    data = await this.prepareData(data);
    return await this.delegate.upsert({
      where: { username: data.username, isActive: true },
      create: data,
      update: { ...data },
      include: this.include,
    });
  }
  async findUniqueOneById(id: number) {
    return await this.delegate.findUnique({
      where: { id, isActive: true },
      include: this.include,
    });
  }
  async findUniqueOneByUuid(uuid: string) {
    return await this.delegate.findUnique({
      where: { uuid, isActive: true },
      include: this.include,
    });
  }
  async findUniqueOneByUsername(username: string) {
    return await this.delegate.findUnique({
      where: { username, isActive: true },
      include: this.include,
    });
  }
  async findFirstOneByPassword(password: string) {
    return await this.delegate.findFirst({
      where: { password, isActive: true },
      include: this.include,
    });
  }
  async findFirstOneByFirstName(firstName: string) {
    return await this.delegate.findFirst({
      where: { firstName, isActive: true },
      include: this.include,
    });
  }
  async findFirstOneByLastName(lastName: string) {
    return await this.delegate.findFirst({
      where: { lastName, isActive: true },
      include: this.include,
    });
  }
  async findFirstOneByMiddleName(middleName: string) {
    return await this.delegate.findFirst({
      where: { middleName, isActive: true },
      include: this.include,
    });
  }
  async findFirstOneByOtpSecret(otpSecret: string) {
    return await this.delegate.findFirst({
      where: { otpSecret, isActive: true },
      include: this.include,
    });
  }
  async findMany(query?: UserFindManyDto) {
    return await this.delegate.findMany({ ...query, include: this.include });
  }
  async updateOneById(id: number, data: UserUpdateDto) {
    data = await this.prepareData(data);
    return await this.delegate.update({
      where: { id, isActive: true },
      data,
      include: this.include,
    });
  }
  async updateOneByUuid(uuid: string, data: UserUpdateDto) {
    data = await this.prepareData(data);
    return await this.delegate.update({
      where: { uuid, isActive: true },
      data,
      include: this.include,
    });
  }
  async updateOneByUsername(username: string, data: UserUpdateDto) {
    data = await this.prepareData(data);
    return await this.delegate.update({
      where: { username, isActive: true },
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
  async recoverOneByUuid(uuid: string) {
    return await this.delegate.update({
      where: { uuid, isActive: false },
      data: { isActive: true },
      include: this.include,
    });
  }

  async softDeleteOneByUuid(uuid: string) {
    return await this.delegate.update({
      where: { uuid, isActive: true },
      data: { isActive: false },
      select: { id: true },
    });
  }

  async hardDeleteOneByUuid(uuid: string) {
    return await this.delegate.delete({
      where: { uuid },
      select: { id: true },
    });
  }
  async recoverOneByUsername(username: string) {
    return await this.delegate.update({
      where: { username, isActive: false },
      data: { isActive: true },
      include: this.include,
    });
  }

  async softDeleteOneByUsername(username: string) {
    return await this.delegate.update({
      where: { username, isActive: true },
      data: { isActive: false },
      select: { id: true },
    });
  }

  async hardDeleteOneByUsername(username: string) {
    return await this.delegate.delete({
      where: { username },
      select: { id: true },
    });
  }
  async isUniqueExist(data: UserUpdateDto | UserCreateDto) {
    const result = [
      data.username &&
        (await this.findUniqueOneByUsername(data.username)) &&
        'username',
    ]
      .filter((e) => e)
      .map((fieldName) => {
        return {
          constraint: 'isUnique',
          propery: fieldName,
          message: `${fieldName} should be unqiue`,
        };
      });
    if (result.length > 0) {
      return result;
    }
    return undefined;
  }
  get include() {
    return {
      userRoles: { include: { role: true } },
      userPermissions: { include: { permission: true } },
      sessions: true,
    } satisfies P.Prisma.UserInclude;
  }
  protected async prepareData<T extends UserCreateDto | UserUpdateDto>(
    data: T,
  ): Promise<T> {
    return data;
  }

  protected async prepareQuery<T extends UserFindManyDto>(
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
