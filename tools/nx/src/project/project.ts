import { names } from '@aenode/names';
import { formatFiles, generateFiles, readJson, type Tree, updateJson } from '@nx/devkit';
import { basename, join } from 'node:path';
import type { ProjectGeneratorSchema } from './schema.js';

export async function projectGenerator(tree: Tree, options: ProjectGeneratorSchema) {
  const {
    name: workspaceProjectName,
    version,
    homepage,
    funding,
    author,
  } = readJson<Record<string, string>>(tree, 'package.json', {});

  const orgName = workspaceProjectName.split(/\//).shift()?.slice(1);
  const directory = options.directory;
  const shortName = basename(directory);
  const projectNames = names(`@${orgName}/${shortName}`);
  const target = directory;

  const aenodeVersion = options.aenodeVersion ?? 'workspace:*';

  const paramters = {
    ...projectNames,
    workspaceProjectName,
    orgName,
    directory,
    homepage,
    version,
    author,
    funding,
    aenodeVersion,
  };

  generateFiles(tree, join(import.meta.dirname, 'files/common'), target, paramters);
  generateFiles(tree, join(import.meta.dirname, `files/${options.type}`), target, paramters);

  updateJson(tree, 'tsconfig.json', (value) => {
    value.references ??= [];
    const path = `./${directory}`;
    if (value.references.find((e: any) => e.path === path)) return value;

    value.references.push({ path });

    return value;
  });

  await formatFiles(tree);
}

export default projectGenerator;
