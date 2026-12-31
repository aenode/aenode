import { rename as aeRename, files } from '@aenode/fs';
import { Command } from 'commander';
import { basename, dirname, join } from 'path';
import { cwd } from 'process';
import { simpleGit } from 'simple-git';

export function rename(program: Command): void {
  program
    .command('rename')
    .description('Rename file names by given parameters')
    .option('-r, --recursive', 'Recursive', false)
    .option('-s, --suffix <string>', 'File name suffix')
    .option('--ignoreGit <boolean>', 'Ignore git', false)
    .action(async ({ suffix, recursive, ignoreGit }, command: Command) => {
      const root = cwd();

      const git = simpleGit(root);

      const status = await git.status();

      if (ignoreGit === false) {
        if (!status.isClean()) {
          command.error('Uncommitted changes. Commit or stash them first.');
        }
      }

      const readableFiles = files(root, recursive);

      for await (const filepath of readableFiles) {
        console.table({ filepath, suffix });
        if (suffix) {
          const newFilepath = join(dirname(filepath), basename(filepath) + suffix);
          console.log(`Renaming ${filepath} with ${newFilepath}`);
          await aeRename(filepath, newFilepath);
        }
      }
    });
}
