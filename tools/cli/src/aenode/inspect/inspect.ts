import { readYamlFile } from '@aenode/fs';
import { normalizeModel } from '@aenode/printers/common';
import { prismaJunctionModel, prismaModel } from '@aenode/printers/prisma';
import { filterCreateDtoFields, printDtoClass } from '@aenode/printers/ts';
import type { Model } from '@aenode/schema';
import type { Command } from 'commander';
import { join } from 'node:path';
import { modelsRoot } from '../common/common.js';

export function inspect(program: Command) {
  program
    .command('inspect')
    .description('Display model configuration by model name')
    .requiredOption('-m,--modelName <string>')
    .action(async ({ modelName }) => {
      const modelFilePath = join(modelsRoot(), `${modelName}.yaml`);

      let model = await readYamlFile<Model>(modelFilePath);
      model = normalizeModel(modelName, model);
      console.log(model);

      {
        const result = prismaModel(model, '');
        console.log('Prisma Model');
        console.log(result);
      }

      const fields = filterCreateDtoFields(model);
      {
        const result = printDtoClass('UserCreateDto', fields);
        console.log('Model Dto');
        console.log(result);
      }

      {
        console.log(prismaJunctionModel('user', ['role']));
      }
    });
}
