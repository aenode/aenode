import type { NormalizedRelationOptions } from '@aenode/schema';

export function relationReferenceAnotations(
  options: NormalizedRelationOptions,
): string {
  const rel = (content: string) => `@relation(${content})`;

  if (options.type === 'relation') {
    if (options.fields.length !== options.references.length) {
      throw new Error('fields and references does not have the same length!');
    }
    rel(
      [
        `"${options.relationName}"`,
        `fields: [${options.fields}]`,
        `references: [${options.references}]`,
        `onDelete: [${options.onDelete ?? 'Set Null'}]`,
      ].join(', '),
    );
  }

  return rel(`"${options.relationName}"`);
}
