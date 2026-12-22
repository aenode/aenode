import { files, readYamlFile, writeTextFile } from '@aenode/fs';
import {
  type EnumModel,
  type Model,
  type NormalizedProject,
  type ObjectModel,
  type Project,
} from '@aenode/schema';
import {
  normalizeEnumModel,
  normalizeModel,
  normalizeObjectModel,
  normalizeProject,
  prisma,
} from '@aenode/schema/prisma';
import type { Command } from 'commander';
import { join } from 'node:path';
import {
  enumsPath,
  modelsPath,
  objectsPath,
  projectFilePath,
  workingDirectory,
} from '../common/common.js';

export function prismaSchema(program: Command) {
  program
    .command('prisma')
    .description('Print prisma schema ')
    .action(async () => {
      const project = await readYamlFile<NormalizedProject>(projectFilePath());

      const modelFiles = await files(modelsPath());
      const enumFiles = await files(enumsPath());
      const objectFiles = await files(objectsPath());

      project.objects = await Promise.all(
        objectFiles.map(async (e) => {
          const modelContent = await readYamlFile<ObjectModel>(
            join(e.parentPath, e.name),
          );

          const modelName = e.name.split('.').shift();
          if (!modelName) {
            throw new Error('Model name error');
          }
          return normalizeObjectModel(modelName, modelContent);
        }),
      );

      project.enums = await Promise.all(
        enumFiles.map(async (e) => {
          const modelContent = await readYamlFile<EnumModel>(
            join(e.parentPath, e.name),
          );

          const modelName = e.name.split('.').shift();
          if (!modelName) {
            throw new Error('Model name error');
          }
          return normalizeEnumModel(modelName, modelContent);
        }),
      );

      project.models = await Promise.all(
        modelFiles.map(async (e) => {
          const modelContent = await readYamlFile<Model>(
            join(e.parentPath, e.name),
          );

          const modelName = e.name.split('.').shift();
          if (!modelName) {
            throw new Error('Model name error');
          }
          return normalizeModel(modelName, modelContent);
        }),
      );

      const normalProject = normalizeProject(project as Project);

      const prismaSchmea = prisma(normalProject);

      await writeTextFile(
        join(workingDirectory(), 'prisma', 'schema.prisma'),
        prismaSchmea,
      );
    });
}
