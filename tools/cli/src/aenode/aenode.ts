import { program } from 'commander';
import { hello } from './hello/hello.js';
import { init } from './init/init.js';
import { inspect } from './inspect/inspect.js';
import { list } from './list/list.js';
import { prismaSchema } from './prisma/prisma.js';

program.name('aenode').description('Aenode project generator');

[hello, init, list, inspect, prismaSchema].forEach((e) => e(program));

program.parse();
