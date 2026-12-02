import { rm } from 'node:fs/promises';
import { isFileExists } from './is-file-exists.js';

/**
 * Remove file/directory if exists, and return true, or return false.
 *
 * @param filePath
 */
export async function remove(filePath: string): Promise<boolean> {
  if (await isFileExists(filePath)) {
    await rm(filePath, { recursive: true });
    return true;
  }

  return false;
}
