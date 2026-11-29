import type { GeneratorManifest } from '@prisma/generator-helper';

export default function onManifest(): GeneratorManifest {
  return {
    prettyName: 'Nestjs dto generator',
    defaultOutput: '../src/generated/nestjs',
    requiresGenerators: ['prisma-client'],
  };
}
