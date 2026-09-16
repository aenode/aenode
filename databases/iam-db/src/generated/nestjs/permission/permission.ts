import { Prop, BaseDtoClass } from '@aenode/prop';
import * as P from '../common/index.js';



export class PermissionReadDto extends BaseDtoClass<PermissionReadDto> {
  @Prop({ required: true }) name?: string
  @Prop({ required: true }) updatedAt?: Date
  @Prop({ required: false }) id?: number
  @Prop({ required: false }) createdAt?: Date
  @Prop({ required: false }) isActive?: boolean
}

export class PermissionCreateDto extends BaseDtoClass<PermissionCreateDto> {
  @Prop({ required: true }) name: string
  @Prop({ required: false }) isActive?: boolean
}

export class PermissionUpdateDto extends BaseDtoClass<PermissionUpdateDto> {
  @Prop({ required: true }) name?: string
  @Prop({ required: false }) isActive?: boolean
}
export class PermissionCreateManyDto extends BaseDtoClass<PermissionCreateManyDto> {
  @Prop({ type:()=> PermissionCreateDto }) data: PermissionCreateDto[];
}

export class PermissionProjectionDto { 
  @Prop() name?: boolean
  @Prop() updatedAt?: boolean
  @Prop() id?: boolean
  @Prop() createdAt?: boolean
  @Prop() isActive?: boolean
}

export class PermissionWhereDto extends BaseDtoClass<PermissionWhereDto> {
  @Prop() name?: P.StringFilterDto
  @Prop() updatedAt?: P.DateFilterDto
  @Prop() id?: P.NumberFilterDto
  @Prop() createdAt?: P.DateFilterDto
  @Prop() isActive?: P.BooleanFilterDto
}

export class PermissionOrderByDto extends BaseDtoClass<PermissionOrderByDto> {
   @Prop({ enum:P.Prisma.SortOrder }) name?: P.Prisma.SortOrder
   @Prop({ enum:P.Prisma.SortOrder }) updatedAt?: P.Prisma.SortOrder
   @Prop({ enum:P.Prisma.SortOrder }) id?: P.Prisma.SortOrder
   @Prop({ enum:P.Prisma.SortOrder }) createdAt?: P.Prisma.SortOrder
   @Prop({ enum:P.Prisma.SortOrder }) isActive?: P.Prisma.SortOrder
 }
export class PermissionFindManyDto extends BaseDtoClass<PermissionFindManyDto> {
  @Prop({ min: 1, default: 20, example: 20 }) take?: number;
  @Prop({ min: 0, default: 0, example: 0 }) skip?: number;
  @Prop({ example: { orderBy: { id: "asc" }  } }) orderBy?: PermissionOrderByDto;
  @Prop({ example: { where: { id: { equals: 1 } } } }) where?: PermissionWhereDto;
}


export class PermissionDelegateService {
  constructor(public readonly delegate: P.Prisma.PermissionDelegate) {}
  async createOne(data: PermissionCreateDto) {
    data = await this.prepareData(data)
    return  await this.delegate.create({ data });
  }
  async createMany(data: PermissionCreateManyDto){
     data.data= await Promise.all(data.data.map(d=>this.prepareData(d)))
     return await this.delegate.createMany({ data:data.data })
  }
  async upsertOneByName(data: PermissionCreateDto) {
    data = await this.prepareData(data)
    return  await this.delegate.upsert({ where: { name: data.name, isActive: true }, create: data, update: {...data, isActive: true }, include: this.include });
  }
  async findUniqueOneById(id: number) {
    return await this.delegate.findUnique({ where: { id, isActive: true}, include: this.include });
  }
  async findUniqueOneByName(name: string) {
    return await this.delegate.findUnique({ where: { name, isActive: true}, include: this.include });
  }
  async findMany(query?: PermissionFindManyDto){
    return await this.delegate.findMany({...query, include: this.include});
  }
  async updateOneById(id: number, data: PermissionUpdateDto) {
    data = await this.prepareData(data)
    return await this.delegate.update({ where: { id, isActive: true }, data, include: this.include });
  }
  async updateOneByName(name: string, data: PermissionUpdateDto) {
    data = await this.prepareData(data)
    return await this.delegate.update({ where: { name, isActive: true }, data, include: this.include });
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
  async recoverOneByName(name: string) {
    return await this.delegate.update({
      where: { name, isActive: false },
      data: { isActive: true },
      include: this.include
    });
  }

  async softDeleteOneByName(name: string) {
    return await this.delegate.update({
      where: { name, isActive: true },
      data: { isActive: false },
      select: { id: true }
    });
  }

  async hardDeleteOneByName(name: string) {
    return await this.delegate.delete({ where: { name }, select: { id: true } });
  }
  async isUniqueExist(data: PermissionUpdateDto | PermissionCreateDto) {
    const result  = [ data.name && await this.findUniqueOneByName(data.name) && 'name'].filter(e=>e)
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
     return {  } satisfies P.Prisma.PermissionInclude;
  }
  protected async prepareData<T extends PermissionCreateDto | PermissionUpdateDto>(data: T): Promise<T> {
    return data;
  }
  
  protected async prepareQuery<T extends PermissionFindManyDto>(query: T | undefined): Promise<T |undefined> {
    return query;
  }
  protected async prepareListResult<T>(items: T[]) {
    return items;
  }
  protected async prepareOneResult<T>(item: T) {
    return item;
  }
}