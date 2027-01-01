import { aenodeNest } from '../src/lib/aenode-nest.js';

describe('aenode-nest', () => {
  it('AenodeNest() -> aenode-nest', () => {
    expect(aenodeNest()).toEqual('aenode-nest');
  });
});
