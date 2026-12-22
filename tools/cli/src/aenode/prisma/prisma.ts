import { files } from '@aenode/fs';
import type { Command } from 'commander';
import { modelsRoot } from '../common/common.js';

export function prismaSchema(program: Command) {
  program
    .command('prisma')
    .description('Print prisma schema ')
    .action(async () => {
      const modelFiles = await files(modelsRoot());

      console.log(modelFiles.map((e) => e.name));
    });
}
