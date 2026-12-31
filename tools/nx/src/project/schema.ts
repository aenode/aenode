import { Names } from '@aenode/names';

export const ProjectType = {
  /**
   * Library project with tsc bundler, vitest, and eslint configuration.
   */
  library: 'library',

  /**
   * Appliation project with tsc bundler, vitest, and eslint configuration, hot reload commands.
   */
  application: 'application',

  /**
   * Nx plugin project
   */
  plugin: 'plugin',

  /**
   * Cli project with pre-installed commander library and a template
   */
  cli: 'cli',

  /**
   * Prisma project with pre-defined schema, build, and generator scripts
   */
  prisma: 'prisma',

  /**
   * Nestjs module project with pre-defined nestjs dependencies and a sample module definition
   */
  module: 'module',
};

export type ProjectType = keyof typeof ProjectType;

export type Author = {
  email: string;
  name: string;
  url: string;
};

export const PackageManagerName = { bun: 'bun', pnpm: 'pnpm', npm: 'npm', yarn: 'yarn' };
export type PackageManagerName = keyof typeof PackageManagerName;

export type ProjectGeneratorOptions = {
  type: ProjectType;
  projectName: Names;
  displayName: string;
  description: string;
  companyName: string;
  sourceProjectName: string;
  directory: string;
  author: Author;
  homepage: string;
  keywords: string[];
  funding: string[];
  packageManager: PackageManagerName;
  icon: string;
  contributors: Author[];
  slug: string;
};

export type ProjectGeneratorSchema = Partial<ProjectGeneratorOptions>;

export class ProjectGeneratorOptionsCls {
  constructor(protected readonly options: ProjectGeneratorSchema) {}
}
