import { program } from 'commander';

program.name('aenode').description('Aenode cli');

program
  .command('hello')
  .description('Say hello')
  .action(() => {
    console.log('Hello');
  });

program
  .command('bye')
  .description('Say bye')
  .action(() => {
    console.log('bye');
  });

program.parse();
