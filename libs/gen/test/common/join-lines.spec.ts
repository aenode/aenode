import { joinLines } from '../../src/common/join.js';

describe('joinLines', () => {
  it('should join lines', () => {
    const result = joinLines(
      'username String @unique',
      'pasword Int',
      'createdAt DateTime @default(now())',
    );
    console.log(result);

    expect(result).toEqual(
      [
        'username  String   @unique',
        'pasword   Int',
        'createdAt DateTime @default(now())',
      ].join('\n'),
    );
  });
});
