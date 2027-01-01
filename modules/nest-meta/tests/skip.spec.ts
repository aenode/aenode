import { aenodeNestMeta } from '../src/lib/aenode-nest-meta.js';

describe('aenode-nest-meta', () => {
  it('AenodeNestMeta() -> aenode-nest-meta', () => {
    expect(aenodeNestMeta()).toEqual('aenode-nest-meta');
  });
});
