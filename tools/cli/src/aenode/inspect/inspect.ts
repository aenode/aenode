import { readYamlFile } from '@aenode/fs';
import type { Command } from 'commander';
import { join } from 'node:path';
import { modelsRoot } from '../common/common.js';

export function inspect(program: Command) {
  program
    .command('inspect')
    .requiredOption('-m,--model <string>')
    .action(async ({ model }) => {
      const modelFilePath = join(modelsRoot(), `${model}.yaml`);

      console.log(await readYamlFile(modelFilePath));
    });
}
