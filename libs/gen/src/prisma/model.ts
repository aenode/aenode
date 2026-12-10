import type { Model, Project } from '@aenode/schema';
import { AbstractModelPrinter } from '../common/model.js';
import { join } from '../helpers/join.js';
import { PrismaFieldPrinter } from './field.js';
import { PrismaModelNamePrinter } from './name.js';

export class PrismaModelPrinter extends AbstractModelPrinter {
  constructor(project: Readonly<Project>, model: Readonly<Model>) {
    super(project, model, new PrismaModelNamePrinter(model),PrismaFieldPrinter,PrismaFieldPrinter);
  }

  get definition(): string {
    return `model ${this.name}`;
  }

  override print(): string {
    return join(
      '\n',
      join(' ', this.definition, '{'),
      this.printFields(),
      this.printRelations(),
      '}',
    );
  }
}
