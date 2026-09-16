import { Prop, BaseDtoClass } from '@aenode/prop';
import * as P from '../common/index.js';



export class UserPermissionReadDto extends BaseDtoClass<UserPermissionReadDto> {
  @Prop({ required: true }) permissionId?: number
  @Prop({ required: true }) userId?: number
  @Prop({ required: true }) updatedAt?: Date
  @Prop({ required: false }) id?: number
  @Prop({ required: false }) createdAt?: Date
  @Prop({ required: false }) isActive?: boolean
}

export class UserPermissionCreateDto extends BaseDtoClass<UserPermissionCreateDto> {
  @Prop({ required: true }) permissionId: number
  @Prop({ required: true }) userId: number
  @Prop({ required: false }) isActive?: boolean
}

export class UserPermissionUpdateDto extends BaseDtoClass<UserPermissionUpdateDto> {
  @Prop({ required: true }) permissionId?: number
  @Prop({ required: true }) userId?: number
  @Prop({ required: false }) isActive?: boolean
}
export class UserPermissionCreateManyDto extends BaseDtoClass<UserPermissionCreateManyDto> {
  @Prop({ type:()=> UserPermissionCreateDto }) data: UserPermissionCreateDto[];
}

export class UserPermissionProjectionDto { 
  @Prop() permissionId?: boolean
  @Prop() userId?: boolean
  @Prop() updatedAt?: boolean
  @Prop() id?: boolean
  @Prop() createdAt?: boolean
  @Prop() isActive?: boolean
}

export class UserPermissionWhereDto extends BaseDtoClass<UserPermissionWhereDto> {
  @Prop() permissionId?: P.NumberFilterDto
  @Prop() userId?: P.NumberFilterDto
  @Prop() updatedAt?: P.DateFilterDto
  @Prop() id?: P.NumberFilterDto
  @Prop() createdAt?: P.DateFilterDto
  @Prop() isActive?: P.BooleanFilterDto
}

export class UserPermissionOrderByDto extends BaseDtoClass<UserPermissionOrderByDto> {
   @Prop({ enum:P.Prisma.SortOrder }) permissionId?: P.Prisma.SortOrder
   @Prop({ enum:P.Prisma.SortOrder }) userId?: P.Prisma.SortOrder
   @Prop({ enum:P.Prisma.SortOrder }) updatedAt?: P.Prisma.SortOrder
   @Prop({ enum:P.Prisma.SortOrder }) id?: P.Prisma.SortOrder
   @Prop({ enum:P.Prisma.SortOrder }) createdAt?: P.Prisma.SortOrder
   @Prop({ enum:P.Prisma.SortOrder }) isActive?: P.Prisma.SortOrder
 }
export class UserPermissionFindManyDto extends BaseDtoClass<UserPermissionFindManyDto> {
  @Prop({ min: 1, default: 20, example: 20 }) take?: number;
  @Prop({ min: 0, default: 0, example: 0 }) skip?: number;
  @Prop({ example: { orderBy: { id: "asc" }  } }) orderBy?: UserPermissionOrderByDto;
  @Prop({ example: { where: { id: { equals: 1 } } } }) where?: UserPermissionWhereDto;
}


export class UserPermissionDelegateService {
  constructor(public readonly delegate: P.Prisma.UserPermissionDelegate) {}
  async createOne(data: UserPermissionCreateDto) {
    data = await this.prepareData(data)
    return  await this.delegate.create({ data });
  }
  async createMany(data: UserPermissionCreateManyDto){
     data.data= await Promise.all(data.data.map(d=>this.prepareData(d)))
     return await this.delegate.createMany({ data:data.data })
  }
  async upsertOneByUserIdAndPermissionId(data: UserPermissionCreateDto){
    data = await this.prepareData(data)
    return  await this.delegate.upsert({ where: { userId_permissionId: { userId: data.userId,permissionId: data.permissionId }, isActive: true }, create: data, update: {...data, isActive: true }, include: this.include })
  }
  async findUniqueOneById(id: number) {
    return await this.delegate.findUnique({ where: { id, isActive: true}, include: this.include });
  }
  async findFirstOneByUserId(userId: number) {
    return await this.delegate.findFirst({ where: { userId, isActive: true }, include: this.include  });
  }
  async findFirstOneByPermissionId(permissionId: number) {
    return await this.delegate.findFirst({ where: { permissionId, isActive: true }, include: this.include  });
  }
  async findMany(query?: UserPermissionFindManyDto){
    return await this.delegate.findMany({...query, include: this.include});
  }
  async findUniqueOneByUserIdAndPermissionId(userId: number, permissionId: number) {
    return await this.delegate.findUnique({ where: { userId_permissionId: {userId, permissionId}, isActive: true }, include: this.include });
  }
  async updateOneById(id: number, data: UserPermissionUpdateDto) {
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
  async isUniqueExist(data: UserPermissionUpdateDto | UserPermissionCreateDto) {
    const result  = [ data.userId&&data.permissionId &&  await this.findUniqueOneByUserIdAndPermissionId(data.userId, data.permissionId) && [ 'userId','permissionId' ]].filter(e=>e)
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
     return {  } satisfies P.Prisma.UserPermissionInclude;
  }
  protected async prepareData<T extends UserPermissionCreateDto | UserPermissionUpdateDto>(data: T): Promise<T> {
    return data;
  }
  
  protected async prepareQuery<T extends UserPermissionFindManyDto>(query: T | undefined): Promise<T |undefined> {
    return query;
  }
  protected async prepareListResult<T>(items: T[]) {
    return items;
  }
  protected async prepareOneResult<T>(item: T) {
    return item;
  }
}