import type { Model, Project } from '@aenode/schema';
import { AbstractModelPrinter } from '../common/model.js';
import { join } from '../helpers/join.js';
import { PrismaFieldPrinter } from './field.js';
import { PrismaModelNamePrinter } from './name.js';
import { PrismaRelationFieldModelPrinter } from './relation.js';

export class PrismaModelPrinter extends AbstractModelPrinter {
  constructor(project: Readonly<Project>, model: Readonly<Model>) {
    super(
      project,
      model,
      new PrismaModelNamePrinter(model),
      PrismaFieldPrinter,
      PrismaRelationFieldModelPrinter,
    );
  }

  get definition(): string {
    return `model ${this.name}`;
  }

  get idFields(): string {
    return join('\n', 'id Int @id @default(autoincrement())');
  }

  get auditFields(): string {
    // if (this.project.arcTypes) {
    //   if (!this.project.arcTypes.includes('TableAudit')) {
    //     return '';
    //   }
    // }

    return join(
      '\n',
      'createdAt DateTime @default(now()) @map("created_at")',
      'updatedAt DateTime @updatedAt @map("updated_at")',
      'isActive  Boolean  @default(true) @map("is_active")',
    );
  }

  override print(): string {
    return join(
      '\n',
      join(' ', this.definition, '{'),
      this.auditFields,
      this.fields,
      this.relations,
      '}',
    );
  }
}
