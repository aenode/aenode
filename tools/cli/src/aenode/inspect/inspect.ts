import { readYamlFile } from '@aenode/fs';
import type { Model } from '@aenode/schema';
import {
    model,
    normalizeModel,
    property,
    propertyAnotations,
    relation,
    relationReference,
} from '@aenode/schema/prisma';
import type { Command } from 'commander';
import { join } from 'node:path';
import { modelsPath } from '../common/common.js';

export function inspect(program: Command) {
  program
    .command('inspect')
    .description('Display model configuration by model name')
    .requiredOption('-m,--modelName <string>')
    .action(async ({ modelName }) => {
      const modelFilePath = join(modelsPath(), `${modelName}.yaml`);

      const modelContent = await readYamlFile<Model>(modelFilePath);
      const modelData = normalizeModel(modelName, modelContent);

      console.log(modelData);
      {
        const result = model(
          modelData,
          [
            modelData.__properties
              ?.map((m) => property(m, propertyAnotations(m)))
              .join('\n'),
            ``,
            '',
            modelData.__relations
              ?.map((m) => {
                if (m.type === 'relation') {
                  return relation(m);
                } else {
                  return relationReference(m);
                }
              })
              .join('\n\n'),
          ].join('\n'),
        );
        console.log(result);
      }
    });
}
