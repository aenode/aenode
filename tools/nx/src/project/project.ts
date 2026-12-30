import { Tree } from '@nx/devkit';
import type { ProjectGeneratorSchema } from './schema';

export async function projectGenerator(_tree: Tree, options: ProjectGeneratorSchema) {
  const projectRoot = `${options.directory}`;

  console.table({ projectRoot });
}

export default projectGenerator;
