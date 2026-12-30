import { program } from 'commander';
import { rename } from './commands/rename.js';
import { suffix } from './commands/suffix.js';

program.name('aenode').description('Aenode cli');

[suffix, rename].forEach((c) => {
  c(program);
});

program.parse();
