import { eslint } from '../src/lib/eslint.js';

describe('eslint', () => {
  it('should work', () => {
    expect(eslint()).toEqual('eslint');
  });
});
