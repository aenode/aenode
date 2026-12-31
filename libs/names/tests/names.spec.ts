import { names } from '../src/lib/names.js';

describe('names', () => {
  it('should work', () => {
    const n = names('@some/name');
    console.table(n);
  });
});
