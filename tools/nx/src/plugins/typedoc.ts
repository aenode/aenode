import {
  CreateNodesContext,
  createNodesFromFiles,
  type CreateNodes,
  type TargetConfiguration,
} from '@nx/devkit';
import { existsSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';

export interface TypedocPluginOptions {
  /** Name of the inferred target. Default: "typedoc" */
  targetName?: string;
  /** Output folder, relative to the workspace root. Default: "dist/docs" */
  outputDir?: string;
}

export const createNodes: CreateNodes<TypedocPluginOptions> = [
  '**/tsconfig.lib.json',
  (configFiles, options, context) => {
    options ??= {};
    return createNodesFromFiles(createProjectNodes, configFiles, options, context);
  },
];

function createProjectNodes(
  configFile: string,
  options: TypedocPluginOptions | undefined,
  context: CreateNodesContext,
) {
  const projectRoot = dirname(configFile);
  const absoluteRoot = join(context.workspaceRoot, projectRoot);
  const has = (file: string) => existsSync(join(absoluteRoot, file));

  // Skip folders that aren't Nx projects
  if (!has('project.json') && !has('package.json')) {
    return {};
  }

  const targetName = options?.targetName ?? 'typedoc';
  const outputDir = posix.join(options?.outputDir ?? 'public', projectRoot);
  const out = posix.relative(projectRoot, outputDir);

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
        targets: { [targetName]: target },
      },
    },
  };
}
