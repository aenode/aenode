import { program } from 'commander';
import { hello } from './hello/hello.js';
import { init } from './init/init.js';

program.name('aenode').description('Aenode project generator');

[hello, init].forEach((e) => e(program));

program.parse();
