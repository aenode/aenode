import '@aenode/fs';
import '@aenode/schema';

import {
  formatFiles,
  generateFiles,
  readProjectConfiguration,
  type Tree,
} from '@nx/devkit';
import * as path from 'node:path';
import type { GenGeneratorSchema } from './schema.js';

export async function genGenerator(tree: Tree, options: GenGeneratorSchema) {
  const projectConfiguration = readProjectConfiguration(tree, options.project);

  const projectRoot = projectConfiguration.root;

  generateFiles(tree, path.join(__dirname, 'files'), projectRoot, options);
  await formatFiles(tree);
}
