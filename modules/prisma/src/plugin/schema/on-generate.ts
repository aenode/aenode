import type { ProjectSchema } from '@aenode/schema';
import type { GeneratorOptions } from '@prisma/generator-helper';

export default async function onGenerate(options: GeneratorOptions) {
  const output = options.generator.output?.value;

  if (!output) throw new Error('output is required!');

  let schema: ProjectSchema;

  try {
    schema = await require('@aenode/iam/schema');
    console.log(schema);
  } catch {
    return;
  }
}
