import { aenodeNestConfig } from '../src/lib/aenode-nest-config.js';

describe('aenode-nest-config', () => {
  it('AenodeNestConfig() -> aenode-nest-config', () => {
    expect(aenodeNestConfig()).toEqual('aenode-nest-config');
  });
});
