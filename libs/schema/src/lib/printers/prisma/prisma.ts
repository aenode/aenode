import { type Project } from '@aenode/schema';
import { databaseDefinition } from './common/index.js';
import { normalizeProject } from './normalize.js';

export function prisma(projectName: string, project: Project): string {
  const nProject = normalizeProject(projectName, project);

  return [databaseDefinition(), nProject.name].join('\n');
}
