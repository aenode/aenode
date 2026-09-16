import { load } from 'js-yaml';
import { readTextFile } from './read-text-file.js';

export async function readYamlFile<T>(
  filepath: string,
  abortController?: AbortController,
): Promise<T> {
  const text = await readTextFile(filepath, abortController);

  return (await load(text)) as T;
}
