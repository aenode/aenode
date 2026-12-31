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
    .option('--ignore-git <boolean>', 'Ignore git', false)
    .action(async ({ suffix, recursive, ignoreGit }, command: Command) => {
      const root = cwd();

      const git = simpleGit(root);

      const prefix = (await git.revparse(['--show-prefix'])).trim();

      if (prefix === '') {
        command.error('Cannot run in the Git root directory. Use a subdirectory.');
      }

      const status = await git.status();

      if (ignoreGit === false) {
        if (!status.isClean()) {
          command.error('Uncommitted changes. Commit or stash them first.');
        }
      }

      const readableFiles = files(root, recursive);

      console.table({ recursive });
      if (suffix !== undefined) {
        console.log(`Suffixing files by ${suffix}`);
        for await (const filepath of readableFiles) {
          const newFilepath = join(dirname(filepath), basename(filepath) + suffix);
          console.table({ filepath, suffix, newFilepath });
          await aeRename(filepath, newFilepath);
        }
      }
    });
}
