import { files } from '@aenode/fs';
import type { Command } from 'commander';
import { join } from 'node:path';
import { cwd } from 'node:process';

async function __list(root: string) {
  const modelsRoot = join(root, 'models');
  const junctionsRoot = join(root, 'junctions');
  const enumsRoot = join(root, 'enums');

  const models = (await files(modelsRoot)).map((e) => e.name);
  const junctions = (await files(junctionsRoot)).map((e) => e.name);
  const enums = (await files(enumsRoot)).map((e) => e.name);

  [
    ['models', models],
    ['junctions', junctions],
    ['enums', enums],
  ].forEach(([k, v]) => {
    console.log(k);
    console.log(v);
    console.log('---');
  });
}

export function list(program: Command) {
  program.command('list').action(async () => {
    const root = join(cwd(), 'project');
    await __list(root);
  });
}
