import { existsSync } from 'fs';

export async function isFileExist(filePath: string) {
  return existsSync(filePath);
}
