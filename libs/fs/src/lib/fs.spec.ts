import { join } from 'node:path';
import { dirs, files, readdir } from './files.js';

describe('fs', () => {
  it('should work', async () => {
    for await (const file of files(join(import.meta.dirname, '..'), true)) {
      console.log(file);
    }
    console.log('-------');
    for await (const file of dirs(join(import.meta.dirname, '..'), true)) {
      console.log(file);
    }
    console.log('-------');
    for await (const file of readdir(join(import.meta.dirname, '..'), true)) {
      console.log(file);
    }
  });
});
