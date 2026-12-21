import { type Project } from '@aenode/schema';
import { prismaDatabaseDefinition } from './common/index.js';

export function prisma(project: Project): string {
  return [prismaDatabaseDefinition(), project.name].join('\n');
}
