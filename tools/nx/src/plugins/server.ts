import {
  type CreateNodesContext,
  createNodesFromFiles,
  type CreateNodes,
  type TargetConfiguration,
} from '@nx/devkit';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

export const createNodes: CreateNodes = [
  '**/tsconfig.app.json',
  (configFiles, options, context) => {
    return createNodesFromFiles(createProjectNodes, configFiles, options, context);
  },
];

function createProjectNodes(configFile: string, _options: unknown, context: CreateNodesContext) {
  const projectRoot = dirname(configFile);
  const absoluteRoot = join(context.workspaceRoot, projectRoot);
  const has = (file: string) => existsSync(join(absoluteRoot, file));

  // Skip folders that aren't Nx projects
  if (!has('project.json') && !has('package.json')) {
    return {};
  }

  const serve: TargetConfiguration = {
    command: `bun --watch src/main.ts`,
    options: { cwd: projectRoot },
    metadata: {
      technologies: ['bun'],
      description: 'Serve the node app',
    },
  };

  return {
    projects: {
      [projectRoot]: {
        targets: {
          serve: serve,
        },
      },
    },
  };
}
