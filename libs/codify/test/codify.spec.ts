import { codify } from '../src/lib/codify.js';

describe('codify', () => {
  it.each`
    value                                   | expected
    ${''}                                   | ${"''"}
    ${'some'}                               | ${"'some'"}
    ${1}                                    | ${'1'}
    ${true}                                 | ${'true'}
    ${false}                                | ${'false'}
    ${{}}                                   | ${'{ }'}
    ${{ name: 1 }}                          | ${'{ name: 1 }'}
    ${{ value: Buffer.from([1, 2, 3, 4]) }} | ${'{ value: Buffer.from([1, 2, 3, 4]) }'}
    ${{ value: BigInt(500) }}               | ${'{ value: 500n }'}
    ${{ value: Symbol('some') }}            | ${"{ value: Symbol('some') }"}
    ${{ value: [1, 2, 'some'] }}            | ${"{ value: [1, 2, 'some'] }"}
  `('codify($value) -> $expected', ({ value, expected }) => {
    expect(codify(value)).toEqual(expected);
  });
});
