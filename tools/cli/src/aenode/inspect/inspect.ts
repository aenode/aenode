import { readYamlFile } from '@aenode/fs';
import { prismaModel } from '@aenode/printers/prisma';
import { classDefinition } from '@aenode/printers/ts';
import type { Model } from '@aenode/schema';
import type { Command } from 'commander';
import { join } from 'node:path';
import { modelsRoot } from '../common/common.js';

export function inspect(program: Command) {
  program
    .command('inspect')
    .description('Display model configuration by model name')
    .requiredOption('-m,--model <string>')
    .action(async ({ model }) => {
      const modelFilePath = join(modelsRoot(), `${model}.yaml`);

      const content = await readYamlFile<Model>(modelFilePath);
      console.log(content);

      {
        const result = prismaModel(content, '');
        console.log('Prisma Model');
        console.log(result);
      }

      {
        const result = classDefinition('UserCreateDto', content);
        console.log('Model Dto');
        console.log(result);
      }
    });
}
