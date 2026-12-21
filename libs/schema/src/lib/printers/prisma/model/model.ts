import { type NormalizedModel } from '@aenode/schema';

export function commonModelProperties(): string {
  return [
    `  id        Int @id @default(autoincrement()) @unique`,
    `  createdAt DateTime @default(now())`,
    `  updatedAt DateTime @updatedAt @default(autoincrement()) @unique @map("updated_at")`,
  ].join('\n');
}

export function modelUniqueAnotations(
  model: Readonly<NormalizedModel>,
): string {
  if (model.uniques) {
    return Object.values(model.uniques)
      .map((e) => {
        return e.join(',');
      })
      .map((uniqueList) => `@@unique([${uniqueList}])`)
      .join('\n');
  }
  return '';
}

export function modelIndexAnotations(model: Readonly<NormalizedModel>): string {
  if (model.indexes) {
    return Object.values(model.indexes)
      .map((e) => {
        return e.join(',');
      })
      .map((uniqueList) => `@@index([${uniqueList}])`)
      .join('\n');
  }
  return '';
}

export function model(
  model: Readonly<NormalizedModel>,
  properties: string,
): string {


  
  return [
    `model ${model.name} {`,
    commonModelProperties(),
    '\n',
    properties,
    '\n',
    modelUniqueAnotations(model),
    modelIndexAnotations(model),
    `  @@map("${model.tableName}")`,
    '}',
  ]
    .filter((e) => e)
    .join('\n');
}
