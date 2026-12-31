import { rename as fsRename } from 'node:fs/promises';
import { isFileExist } from './is-file-exist.js';

export async function rename(oldFilePath: string, newFilePath: string): Promise<void> {
  if (await isFileExist(newFilePath)) {
    throw new Error(`File already exist`, { cause: newFilePath });
  }
  await fsRename(oldFilePath, newFilePath);
}
