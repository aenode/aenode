import { formatFiles, generateFiles, names, type Tree } from '@nx/devkit';
import * as path from 'node:path';
import { currentWorkingDirectory } from '../helpers/current-working-directory.js';
import type { GeneratorSchema } from './schema.js';

export async function generatorFn(tree: Tree, options: GeneratorSchema) {
  const source = path.join(import.meta.dirname, 'files');
  const target = path.join(currentWorkingDirectory(), options.directory);

  const name = path.basename(target);
  generateFiles(tree, source, target, {
    ...names(name),
  });
  await formatFiles(tree);
}

export default generatorFn;
