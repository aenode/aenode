import { joinLines, trim } from '../common/index.js';

/**
 *
 * @param comments
 * @returns
 */
export function propertyComments(...comments: string[]) {
  comments = comments.map(trim).filter((e) => e);
  if (comments && comments.length > 0) {
    return joinLines([
      `/**`,
      comments.map((e) => ` * ${e}`).join('\n'),
      ` * `,
      ` */`,
    ]);
  }

  return '';
}
