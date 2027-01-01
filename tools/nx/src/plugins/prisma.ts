import {
  type CreateNodesContext,
  createNodesFromFiles,
  type CreateNodes,
  type TargetConfiguration,
} from '@nx/devkit';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

export const createNodes: CreateNodes = [
  '**/prisma.config.ts',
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

  const prismaMigrate: TargetConfiguration = {
    command: `bunx prisma migrate dev --name updated `,
    options: { cwd: projectRoot },
    metadata: {
      technologies: ['prisma'],
      description: 'Run prisma migration',
    },
  };

  const prismaGenerate: TargetConfiguration = {
    command: `bunx prisma generate `,
    options: { cwd: projectRoot },
    metadata: {
      technologies: ['prisma'],
      description: 'Run prisma migration',
    },
  };

  const prismaReset: TargetConfiguration = {
    command: `bunx prisma reset `,
    options: { cwd: projectRoot },
    metadata: {
      technologies: ['prisma'],
      description: 'Run prisma migration',
    },
  };

  return {
    projects: {
      [projectRoot]: {
        targets: {
          'prisma:migrate': prismaMigrate,
          'prisma:generate': prismaGenerate,
          'prisma:reset': prismaReset,
        },
      },
    },
  };
}
