import { copyDirectory, isFileExists } from '@aenode/fs';
import type { Command } from 'commander';
import { projectPath, templatesPath } from '../common/index.js';

export function init(program: Command) {
  program.command('init').action(async () => {
    const sourcePath = templatesPath();
    const targetPath = projectPath();

    if (await isFileExists(targetPath)) {
      throw new Error('Target directory exists!', { cause: { targetPath } });
    }

    await copyDirectory(sourcePath, targetPath);
  });
}
