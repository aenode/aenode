import { move } from '@aenode/fs';
import type { Command } from 'commander';
import { join } from 'node:path';
import { cwd } from 'node:process';

export function init(program: Command) {
  program.command('init').action(async () => {
    await move(join('..', 'templates', 'project'), join(cwd(), 'project'));
  });
}
