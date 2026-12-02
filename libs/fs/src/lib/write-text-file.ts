import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

/**
 * Write/crate text file. Create directories if not exists
 *
 * @throws The {@link FileExistsError} when the {@link filePath} exists
 * @param filePath
 * @param content
 * @param abortController
 * @returns
 */
export async function writeTextFile(
  filePath: string,
  content: string,
  abortController?: AbortController,
) {
  await mkdir(dirname(filePath), { recursive: true });

  return writeFile(filePath, content, {
    encoding: 'utf-8',
    signal: abortController?.signal,
  });
}
