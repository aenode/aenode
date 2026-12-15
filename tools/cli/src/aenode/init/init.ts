import { copyDirectory, isFileExists } from '@aenode/fs';
import type { Command } from 'commander';
import { projectRoot, templateRoot } from '../common/index.js';

export function init(program: Command) {
  program.command('init').action(async () => {
    const sourcePath = templateRoot();
    const targetPath = projectRoot();

    if (await isFileExists(targetPath)) {
      throw new Error('Target directory exists!', { cause: { targetPath } });
    }

    await copyDirectory(sourcePath, targetPath);
  });
}
