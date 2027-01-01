import { aenodeNestBoot } from '../src/lib/aenode-nest-boot.js';

describe('aenode-nest-boot', () => {
  it('AenodeNestBoot() -> aenode-nest-boot', () => {
    expect(aenodeNestBoot()).toEqual('aenode-nest-boot');
  });
});
