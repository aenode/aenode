import { Command } from 'commander';

export function suffix(program: Command): void {
  program
    .command('suffix')

    .requiredOption('-s,--suffix <string>', 'File name suffix')
    .action(({ suffix }) => {
      console.table({ suffix });
    });
}
