import { type NormalizedProject } from '@aenode/schema';
import { commonModels, databaseDefinition } from './common/index.js';
import { enumModel } from './model/enum-model.js';
import { model } from './model/model.js';
import { propertyAnotations } from './property/annotations.js';
import { property } from './property/property.js';
import { relation, relationReference } from './property/relation.js';

export function prisma(project: NormalizedProject): string {
  const enumsContent =
    project.enums
      ?.map((e) => {
        return enumModel(e);
      })
      .join('\n\n') ?? '';

  const modelsContent = project.models
    ?.map((m) => {
      const propertiesContent =
        m.__properties
          ?.map((p) => property(p, propertyAnotations(p)))
          .join('\n') ?? '';

      const relationsContent =
        m.__relations
          ?.map((r) => {
            if (r.type === 'relation') {
              return relation(r);
            } else {
              return relationReference(r);
            }
          })
          .join('\n') ?? '';

      return model(m, [propertiesContent, relationsContent].join('\n'));
    })
    .join('\n\n');

  return [
    databaseDefinition(),
    commonModels(),
    enumsContent,
    modelsContent,
  ].join('\n');
}
