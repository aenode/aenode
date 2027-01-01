import { sampleApi } from '../src/lib/sample-api.js';

describe('sampleApi', () => {
  it('should work', () => {
    expect(sampleApi()).toEqual('sample-api');
  });
});
