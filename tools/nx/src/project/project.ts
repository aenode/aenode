import { names } from '@aenode/names';
import { generateFiles, readJson, Tree, workspaceRoot } from '@nx/devkit';
import { basename, join } from 'node:path';
import type { ProjectGeneratorSchema } from './schema.js';

export async function projectGenerator(tree: Tree, options: ProjectGeneratorSchema) {
  const {
    name: workspaceName,
    version,
    homepage,
    funding,
    author,
  } = readJson<Record<string, string>>(tree, 'package.json', {});

  const orgName = workspaceName.split(/\//).shift()?.slice(1);
  const directory = options.directory;
  const shortName = basename(directory);
  const projectNames = names(`@${orgName}/${shortName}`);
  const target = join(workspaceRoot, directory);

  const paramters = {
    ...projectNames,
    directory,
    homepage,
    version,
    author,
    funding,
  };

  generateFiles(tree, join(import.meta.dirname, 'files/common'), target, paramters);
  generateFiles(tree, join(import.meta.dirname, `files/${options.type}`), target, paramters);
}

export default projectGenerator;
