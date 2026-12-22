import { type NormalizedModel } from '@aenode/schema';

function common(): string {
  return [
    `  id Int @id @default(autoincrement()) @unique`,
    ``,
    `  createdAt DateTime @default(now())`,
    `  updatedAt DateTime @updatedAt @map("updated_at")`,
  ].join('\n');
}

function uniques(model: Readonly<NormalizedModel>): string {
  if (model.uniques) {
    return Object.values(model.uniques)
      .map((e) => {
        return e.join(',');
      })
      .map((uniqueList) => `  @@unique([${uniqueList}])`)
      .join('\n');
  }
  return '';
}

export function indexes(model: Readonly<NormalizedModel>): string {
  if (model.indexes) {
    return Object.values(model.indexes)
      .map((e) => {
        return e.join(',');
      })
      .map((uniqueList) => `  @@index([${uniqueList}])`)
      .join('\n');
  }
  return '';
}

export function model(
  model: Readonly<NormalizedModel>,
  properties: string,
): string {
  properties = properties
    .split('\n')
    .map((e) => `  ${e}`)
    .join('\n');
  return [
    `model ${model.name} {`,
    common(),
    '\n',
    properties,
    '\n',
    uniques(model),
    indexes(model),
    `  @@map("${model.tableName}")`,
    '}',
  ]
    .filter((e) => e)
    .join('\n');
}
