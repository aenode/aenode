import { existsSync, PathLike } from 'node:fs';
import { promisify } from 'node:util';

export async function isFileExist(filePath: string) {
  const exist = promisify<PathLike, boolean>(existsSync);
  return await exist(filePath);
}
