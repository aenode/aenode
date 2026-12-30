import { files } from '@aenode/fs';
import { Command } from 'commander';
import { cwd } from 'node:process';

export function rename(program: Command): void {
  program
    .command('rename')
    .option('-r, recursive <boolean>', 'Recursive')
    .option('-s,--suffix <string>', 'File name suffix')
    .action(async ({ suffix, recursive }) => {
      console.table({ suffix, recursive });
      for await (const r of files(cwd())) {
        console.log(r);
      }
    });
}
