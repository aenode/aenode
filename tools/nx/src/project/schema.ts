export const ProjectType = {
  /**
   * Library project with tsc bundler, vitest, and eslint configuration.
   */
  lib: 'lib',

  /**
   * Appliation project with tsc bundler, vitest, and eslint configuration, hot reload commands.
   */
  app: 'app',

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

export type ProjectGeneratorSchema = {
  type: ProjectType;
  directory: string;
  aenodeVersion: string;
};
