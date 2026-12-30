import { files } from '@aenode/fs';
import { Command } from 'commander';
import { cwd } from 'process';
import { simpleGit } from 'simple-git';

export function rename(program: Command): void {
  program
    .command('rename')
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

      console.table({ suffix, recursive });
      for await (const file of files(root, recursive)) {
        console.log(file);
      }
    });
}
