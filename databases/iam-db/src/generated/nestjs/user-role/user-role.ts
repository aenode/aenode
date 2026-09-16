import { Prop, BaseDtoClass } from '@aenode/prop';
import * as P from '../common/index.js';



export class UserRoleReadDto extends BaseDtoClass<UserRoleReadDto> {
  @Prop({ required: true }) roleId?: number
  @Prop({ required: true }) userId?: number
  @Prop({ required: true }) updatedAt?: Date
  @Prop({ required: false }) id?: number
  @Prop({ required: false }) createdAt?: Date
  @Prop({ required: false }) isActive?: boolean
}

export class UserRoleCreateDto extends BaseDtoClass<UserRoleCreateDto> {
  @Prop({ required: true }) roleId: number
  @Prop({ required: true }) userId: number
  @Prop({ required: false }) isActive?: boolean
}

export class UserRoleUpdateDto extends BaseDtoClass<UserRoleUpdateDto> {
  @Prop({ required: true }) roleId?: number
  @Prop({ required: true }) userId?: number
  @Prop({ required: false }) isActive?: boolean
}
export class UserRoleCreateManyDto extends BaseDtoClass<UserRoleCreateManyDto> {
  @Prop({ type:()=> UserRoleCreateDto }) data: UserRoleCreateDto[];
}

export class UserRoleProjectionDto { 
  @Prop() roleId?: boolean
  @Prop() userId?: boolean
  @Prop() updatedAt?: boolean
  @Prop() id?: boolean
  @Prop() createdAt?: boolean
  @Prop() isActive?: boolean
}

export class UserRoleWhereDto extends BaseDtoClass<UserRoleWhereDto> {
  @Prop() roleId?: P.NumberFilterDto
  @Prop() userId?: P.NumberFilterDto
  @Prop() updatedAt?: P.DateFilterDto
  @Prop() id?: P.NumberFilterDto
  @Prop() createdAt?: P.DateFilterDto
  @Prop() isActive?: P.BooleanFilterDto
}

export class UserRoleOrderByDto extends BaseDtoClass<UserRoleOrderByDto> {
   @Prop({ enum:P.Prisma.SortOrder }) roleId?: P.Prisma.SortOrder
   @Prop({ enum:P.Prisma.SortOrder }) userId?: P.Prisma.SortOrder
   @Prop({ enum:P.Prisma.SortOrder }) updatedAt?: P.Prisma.SortOrder
   @Prop({ enum:P.Prisma.SortOrder }) id?: P.Prisma.SortOrder
   @Prop({ enum:P.Prisma.SortOrder }) createdAt?: P.Prisma.SortOrder
   @Prop({ enum:P.Prisma.SortOrder }) isActive?: P.Prisma.SortOrder
 }
export class UserRoleFindManyDto extends BaseDtoClass<UserRoleFindManyDto> {
  @Prop({ min: 1, default: 20, example: 20 }) take?: number;
  @Prop({ min: 0, default: 0, example: 0 }) skip?: number;
  @Prop({ example: { orderBy: { id: "asc" }  } }) orderBy?: UserRoleOrderByDto;
  @Prop({ example: { where: { id: { equals: 1 } } } }) where?: UserRoleWhereDto;
}


export class UserRoleDelegateService {
  constructor(public readonly delegate: P.Prisma.UserRoleDelegate) {}
  async createOne(data: UserRoleCreateDto) {
    data = await this.prepareData(data)
    return  await this.delegate.create({ data });
  }
  async createMany(data: UserRoleCreateManyDto){
     data.data= await Promise.all(data.data.map(d=>this.prepareData(d)))
     return await this.delegate.createMany({ data:data.data })
  }
  async upsertOneByUserIdAndRoleId(data: UserRoleCreateDto){
    data = await this.prepareData(data)
    return  await this.delegate.upsert({ where: { userId_roleId: { userId: data.userId,roleId: data.roleId }, isActive: true }, create: data, update: {...data, isActive: true }, include: this.include })
  }
  async findUniqueOneById(id: number) {
    return await this.delegate.findUnique({ where: { id, isActive: true}, include: this.include });
  }
  async findFirstOneByUserId(userId: number) {
    return await this.delegate.findFirst({ where: { userId, isActive: true }, include: this.include  });
  }
  async findFirstOneByRoleId(roleId: number) {
    return await this.delegate.findFirst({ where: { roleId, isActive: true }, include: this.include  });
  }
  async findMany(query?: UserRoleFindManyDto){
    return await this.delegate.findMany({...query, include: this.include});
  }
  async findUniqueOneByUserIdAndRoleId(userId: number, roleId: number) {
    return await this.delegate.findUnique({ where: { userId_roleId: {userId, roleId}, isActive: true }, include: this.include });
  }
  async updateOneById(id: number, data: UserRoleUpdateDto) {
    data = await this.prepareData(data)
    return await this.delegate.update({ where: { id, isActive: true }, data, include: this.include });
  }
  async recoverOneById(id: number) {
    return await this.delegate.update({
      where: { id, isActive: false },
      data: { isActive: true },
      include: this.include
    });
  }

  async softDeleteOneById(id: number) {
    return await this.delegate.update({
      where: { id, isActive: true },
      data: { isActive: false },
      select: { id: true }
    });
  }

  async hardDeleteOneById(id: number) {
    return await this.delegate.delete({ where: { id }, select: { id: true } });
  }
  async isUniqueExist(data: UserRoleUpdateDto | UserRoleCreateDto) {
    const result  = [ data.userId&&data.roleId &&  await this.findUniqueOneByUserIdAndRoleId(data.userId, data.roleId) && [ 'userId','roleId' ]].filter(e=>e)
       .map((fieldName) => {
        return {
          constraint: 'isUnique',
          propery: fieldName,
          message: `${fieldName} should be unqiue`,
        };
      });
    if(result.length > 0){
       return result
    }
    return undefined
  }
  get include() { 
     return {  } satisfies P.Prisma.UserRoleInclude;
  }
  protected async prepareData<T extends UserRoleCreateDto | UserRoleUpdateDto>(data: T): Promise<T> {
    return data;
  }
  
  protected async prepareQuery<T extends UserRoleFindManyDto>(query: T | undefined): Promise<T |undefined> {
    return query;
  }
  protected async prepareListResult<T>(items: T[]) {
    return items;
  }
  protected async prepareOneResult<T>(item: T) {
    return item;
  }
}