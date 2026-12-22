import type { NormalizedProject, Project } from '@aenode/schema';
import {
  normalizeEnumModel,
  normalizeModel,
  normalizeModels,
  normalizeObjectModel,
} from './normalize-model.js';

export function normalizeProject(project: Project): NormalizedProject {
  const name = project.name;

  const enums = Object.entries(project.enums ?? {}).map(([key, value]) =>
    normalizeEnumModel(key, value),
  );

  const models = normalizeModels(
    Object.entries(project.models ?? {}).map(([key, value]) =>
      normalizeModel(key, value),
    ),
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
