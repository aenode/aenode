import type { NormalizedProject, Project } from '@aenode/schema';
import {
    normalizeEnumModel,
    normalizeModel,
    normalizeObjectModel,
} from './model/normalize.js';

export function normalizeProject(
  projectName: string,
  project: Project,
): NormalizedProject {
  const name = project.name ?? projectName;

  const enums = Object.entries(project.enums ?? {}).map(([key, value]) =>
    normalizeEnumModel(key, value),
  );

  const models = Object.entries(project.models ?? {}).map(([key, value]) =>
    normalizeModel(key, value),
  );
  const objects = Object.entries(project.objects ?? {}).map(([key, value]) =>
    normalizeObjectModel(key, value),
  );

  return {
    name,
    description: project.description,
    database: project.database,
    enums,
    models,
    objects,
  };
}
