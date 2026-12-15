import type { Command } from 'commander';
import { cwd } from 'node:process';

export function init(program: Command) {
  program.command('init').action(() => {
    console.log(cwd());
  });
}
