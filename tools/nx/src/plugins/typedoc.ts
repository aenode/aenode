import {
  createNodesFromFiles,
  type CreateNodes,
  type CreateNodesContext,
  type TargetConfiguration,
} from '@nx/devkit';
import { existsSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

export const createNodes: CreateNodes = [
  '**/tsconfig.lib.json',
  (configFiles, options, context) => {
    options ??= {};
    return createNodesFromFiles(createProjectNodes, configFiles, options, context);
  },
];

function createProjectNodes(configFile: string, _options: any, context: CreateNodesContext) {
  const projectRoot = dirname(configFile);
  const absoluteRoot = join(context.workspaceRoot, projectRoot);
  const has = (file: string) => existsSync(join(absoluteRoot, file));

  // Skip folders that aren't Nx projects
  if (!has('project.json') && !has('package.json')) {
    return {};
  }

  const outputDir = join('docs', projectRoot);
  const out = relative(projectRoot, outputDir);

  const entry = has('src/index.ts')
    ? '--entryPoints src/index.ts'
    : '--entryPoints src --entryPointStrategy expand';

  const target: TargetConfiguration = {
    command: `typedoc --tsconfig tsconfig.lib.json ${entry} --out "${out}"`,
    options: { cwd: projectRoot },
    cache: true,
    inputs: ['default', '^default', { externalDependencies: ['typedoc'] }],
    outputs: [`{workspaceRoot}/${outputDir}`],
    metadata: {
      technologies: ['typedoc'],
      description: 'Generate API documentation with TypeDoc',
    },
  };

  return {
    projects: {
      [projectRoot]: {
        targets: { doc: target },
      },
    },
  };
}
