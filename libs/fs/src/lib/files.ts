import { readdir } from 'node:fs/promises';
import { isFileExists } from './is-file-exists.js';

export async function files(rootPath: string) {
  if (await isFileExists(rootPath)) {
    const dirs = await readdir(rootPath, {
      recursive: true,
      withFileTypes: true,
    });

    return dirs.filter((e) => e.isFile());
  }
  return [];
}
