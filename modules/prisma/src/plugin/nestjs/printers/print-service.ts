import { names } from '@aenode/names';
import type { DMMF } from '@prisma/generator-helper';
import { FieldMetadata } from '../../helpers/field-metadata.js';

export function printUpsertByMethod(
  modelName: string,
  field: DMMF.Field,
): string {
  const { pascal, camel } = names(field.name);

  return [
    `  async upsertOneBy${pascal}(data: ${modelName}CreateDto) {`,
    `    data = await this.prepareData(data)`,
    `    return  await this.delegate.upsert({ where: { ${camel}: data.${camel}, isActive: true }, create: data, update: {...data, isActive: true }, include: this.include });`,
    `  }`,
  ].join('\n');
}

export function __printUpsertCompositeMethod(
  modelName: string,
  fields: DMMF.Field[],
) {
  const fieldNames = fields.map((e) => names(e.name));
  const compositeMethodSuffix = fieldNames.map((e) => e.pascal).join('And');
  const compositeWhereName = fieldNames.map((e) => e.camel).join('_');

  const compositeWhereOptins = fieldNames
    .map((e) => `${e.camel}: data.${e.camel}`)
    .join(',');

  return [
    `  async upsertOneBy${compositeMethodSuffix}(data: ${modelName}CreateDto){`,
    `    data = await this.prepareData(data)`,
    `    return  await this.delegate.upsert({ where: { ${compositeWhereName}: { ${compositeWhereOptins} }, isActive: true }, create: data, update: {...data, isActive: true }, include: this.include })`,
    `  }`,
  ].join('\n');
}

export function printUpsertCompositeMethods(model: DMMF.Model) {
  const content: string[] = [];

  if (model.uniqueFields && model.uniqueFields.length > 0) {
    for (const fieldNames of model.uniqueFields) {
      if (fieldNames.length >= 2) {
        const fields = fieldNames.map((fieldName) => {
          const field = model.fields.find((e) => e.name === fieldName);

          if (!field) {
            throw new Error('field not found');
          }
          return field;
        });

        content.push(__printUpsertCompositeMethod(model.name, fields));
      }
    }
  }
  return content.join('\n');
}

export function printFindUnqiueByMethod(_model: DMMF.Model, field: DMMF.Field) {
  const { pascal, camel } = names(field.name);
  const meta = new FieldMetadata(field);
  const type = meta.tsType;

  return [
    `  async findUniqueOneBy${pascal}(${camel}: ${type}) {`,
    `    return await this.delegate.findUnique({ where: { ${camel}, isActive: true}, include: this.include });`,
    `  }`,
  ].join('\n');
}

export function printFindFirstByMethod(field: DMMF.Field) {
  const { pascal, camel } = names(field.name);
  const meta = new FieldMetadata(field);
  const type = meta.tsType;

  return [
    `  async findFirstOneBy${pascal}(${camel}: ${type}) {`,
    `    return await this.delegate.findFirst({ where: { ${camel}, isActive: true }, include: this.include  });`,
    `  }`,
  ].join('\n');
}

export function __printFindCompositeUnqiueMethod(unqiueFields: DMMF.Field[]) {
  const methodNameSuffix = unqiueFields
    .map((e) => e.name)
    .map((e) => names(e).pascal)
    .join('And');
  const params = unqiueFields
    .map((e) => new FieldMetadata(e))
    .map((e) => `${e.name}: ${e.tsType}`)
    .join(', ');
  const paramsInName = unqiueFields.map((e) => e.name).join('_');
  const paramsInParam = unqiueFields.map((e) => e.name).join(', ');

  return [
    `  async findUniqueOneBy${methodNameSuffix}(${params}) {`,
    `    return await this.delegate.findUnique({ where: { ${paramsInName}: {${paramsInParam}}, isActive: true }, include: this.include });`,
    `  }`,
  ].join('\n');
}

export function printFindCompositeUnqiueMethod(model: DMMF.Model) {
  if (model.uniqueFields && model.uniqueFields.length > 0) {
    const content = [];
    for (const fieldNames of model.uniqueFields) {
      if (fieldNames.length >= 2) {
        const fields = fieldNames.map((e) => {
          const found = model.fields.find((f) => f.name === e);
          if (!found) throw new Error('Field not found');
          return found;
        });
        content.push(__printFindCompositeUnqiueMethod(fields));
      }
    }

    return content.join('\n');
  }

  return '';
}

export function printUpdateByMethod(modelName: string, field: DMMF.Field) {
  const { pascal, camel } = names(field.name);
  const meta = new FieldMetadata(field);
  const type = meta.tsType;

  return [
    `  async updateOneBy${pascal}(${camel}: ${type}, data: ${modelName}UpdateDto) {`,
    `    data = await this.prepareData(data)`,
    `    return await this.delegate.update({ where: { ${camel}, isActive: true }, data, include: this.include });`,
    `  }`,
  ].join('\n');
}

export function printDeleteByMethods(field: DMMF.Field) {
  const { pascal, camel } = names(field.name);
  const meta = new FieldMetadata(field);
  const type = meta.tsType;

  return [
    `  async recoverOneBy${pascal}(${camel}: ${type}) {`,
    `    return await this.delegate.update({`,
    `      where: { ${camel}, isActive: false },`,
    `      data: { isActive: true },`,
    `      include: this.include`,
    `    });`,
    `  }`,

    ``,
    `  async softDeleteOneBy${pascal}(${camel}: ${type}) {`,
    `    return await this.delegate.update({`,
    `      where: { ${camel}, isActive: true },`,
    `      data: { isActive: false },`,
    `      select: { id: true }`,
    `    });`,
    `  }`,
    ``,
    `  async hardDeleteOneBy${pascal}(${camel}: ${type}) {`,
    `    return await this.delegate.delete({ where: { ${camel} }, select: { id: true } });`,
    `  }`,
  ].join('\n');
}

export function printIsExistMethod(model: DMMF.Model): string {
  const inputFields = model.fields
    .filter((e) => e.kind !== 'object' && !e.isList)
    .filter((e) => e.isUnique && !e.isId)
    .filter((e) => new FieldMetadata(e).isInputField);

  const compositeUniqueFields = model.uniqueFields.map((fields) =>
    fields.map((fn) => {
      const found = model.fields.find((e) => e.name === fn);

      if (!found) {
        throw new Error('not found');
      }
      return found;
    }),
  );

  const uniqueFieldsCheck = inputFields
    .map((field) => {
      const { pascal, camel } = names(field.name);
      return `data.${camel} && await this.findUniqueOneBy${pascal}(data.${camel}) && '${camel}'`;
    })
    .join(',');

  const compositeUniqueFieldsCheck = compositeUniqueFields
    .map((fields) => {
      const methodNameSuffix = fields
        .map((e) => e.name)
        .map((e) => names(e).pascal)
        .join('And');
      const params = fields
        .map((e) => new FieldMetadata(e))
        .map((e) => `data.${e.name}`)
        .join(', ');

      const checker = fields.map((e) => `data.${e.name}`).join('&&');

      const result = fields.map((e) => `'${e.name}'`).join(',');

      return `${checker} &&  await this.findUniqueOneBy${methodNameSuffix}(${params}) && [ ${result} ]`;
    })
    .join(',');

  if (uniqueFieldsCheck || compositeUniqueFieldsCheck) {
    return [
      `  async isUniqueExist(data: ${model.name}UpdateDto | ${model.name}CreateDto) {`,
      `    const result  = [ ${[uniqueFieldsCheck, compositeUniqueFieldsCheck].filter((d) => d).join(', ')}].filter(e=>e)`,
      `       .map((fieldName) => {
        return {
          constraint: 'isUnique',
          propery: fieldName,
          message: \`\${fieldName} should be unqiue\`,
        };
      });`,
      `    if(result.length > 0){`,
      `       return result`,
      `    }`,
      `    return undefined`,
      `  }`,
    ].join('\n');
  }
  return '';
}

export function printService(model: DMMF.Model) {
  const modelName = model.name;

  const ownFields = model.fields.filter(
    (e) =>
      !e.isList &&
      e.type !== 'Json' &&
      e.kind !== 'object' &&
      e.name !== 'isActive' &&
      e.name !== 'createdAt' &&
      e.name !== 'updatedAt',
  );
  const includedFields = model.fields
    .filter((e) => e.kind === 'object')
    .filter((e) => new FieldMetadata(e).include !== undefined);

  const noneUniqueFields = ownFields.filter((e) => !(e.isUnique || e.isId));

  const uniqueFields = ownFields.filter((e) => e.isUnique || e.isId);

  const uniqueInputFields = uniqueFields.filter(
    (e) => new FieldMetadata(e).isInputField,
  );

  const findUnqiueOneMethods = uniqueFields
    .map((field) => printFindUnqiueByMethod(model, field))
    .join('\n');

  const findFirstOneMethods = noneUniqueFields
    .map((field) => printFindFirstByMethod(field))
    .join('\n');

  const updateByMethods = uniqueFields
    .map((field) => printUpdateByMethod(modelName, field))
    .join('\n');

  const deleteByMethods = uniqueFields
    .map((field) => printDeleteByMethods(field))
    .join('\n');

  const compositeUnqiueMethods = printFindCompositeUnqiueMethod(model);

  const upsertOneMethods = uniqueInputFields
    .map((field) => printUpsertByMethod(model.name, field))
    .join('\n');

  const upsertCompositeMethods = printUpsertCompositeMethods(model);

  const isExistMethod = printIsExistMethod(model);

  const includeOptions = includedFields
    .map((e) => {
      const fieldName = e.name;
      const includeValue = new FieldMetadata(e).include;
      const includeOption =
        includeValue !== undefined
          ? includeValue === true
            ? 'true'
            : `{ include: { ${includeValue}: true } }`
          : '{}';
      return `${fieldName}: ${includeOption}`;
    })
    .join(', ');

  return [
    `export class ${modelName}DelegateService {`,
    `  constructor(public readonly delegate: P.Prisma.${modelName}Delegate) {}`,
    ``,
    ``,
    ``,
    `  async createOne(data: ${modelName}CreateDto) {`,
    `    data = await this.prepareData(data)`,
    `    return  await this.delegate.create({ data });`,
    `  }`,

    `  async createMany(data: ${modelName}CreateManyDto){`,
    `     data.data= await Promise.all(data.data.map(d=>this.prepareData(d)))`,
    `     return await this.delegate.createMany({ data:data.data })`,
    `  }`,

    upsertOneMethods,
    upsertCompositeMethods,
    findUnqiueOneMethods,
    findFirstOneMethods,
    `  async findMany(query?: ${modelName}FindManyDto){`,
    `    return await this.delegate.findMany({...query, include: this.include});`,
    `  }`,

    compositeUnqiueMethods,
    updateByMethods,
    deleteByMethods,
    isExistMethod,

    `  get include() { `,
    `     return { ${includeOptions} } satisfies P.Prisma.${modelName}Include;`,
    `  }`,

    `  protected async prepareData<T extends ${modelName}CreateDto | ${modelName}UpdateDto>(data: T): Promise<T> {`,
    `    return data;`,
    `  }`,
    `  `,
    `  protected async prepareQuery<T extends ${modelName}FindManyDto>(query: T | undefined): Promise<T |undefined> {`,
    `    return query;`,
    `  }`,
    `  protected async prepareListResult<T>(items: T[]) {`,
    `    return items;`,
    `  }`,
    ``,
    `  protected async prepareOneResult<T>(item: T) {`,
    `    return item;`,
    `  }`,

    `}`,
  ]
    .filter((e) => e)
    .join('\n');
}
