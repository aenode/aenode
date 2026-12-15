import type { Command } from 'commander';

export function hello(program: Command) {
  program
    .command('hello')
    .option('-n, --name <string>', 'What is your name')
    .action(({ name }) => {
      console.log(name);
    });
}
