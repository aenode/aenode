import { existsSync } from 'fs';
import { dump, load } from 'js-yaml';
import { readFile, writeFile } from 'node:fs/promises';

export async function readFileAsBuffer(
  filepath: string,
  controller?: AbortController,
): Promise<Buffer> {
  return await readFile(filepath, { signal: controller?.signal });
}

export async function isFileExist(filePath: string) {
  return existsSync(filePath);
}

export async function readTextFile(
  filepath: string,
  controller?: AbortController,
): Promise<string> {
  return await readFile(filepath, { encoding: 'utf-8', signal: controller?.signal });
}

export async function readJsonFile<T extends object>(
  filepath: string,
  controller?: AbortController,
): Promise<T> {
  return await JSON.parse(await readTextFile(filepath, controller));
}

export async function readYamlFile<T extends object>(
  filepath: string,
  controller?: AbortController,
): Promise<T> {
  return (await load(await readTextFile(filepath, controller))) as T;
}

export async function writeTextFile(
  filepath: string,
  content: string,
  controller?: AbortController,
): Promise<void> {
  await writeFile(filepath, content, { encoding: 'utf-8', signal: controller?.signal });
}

export async function writeJsonFile<T extends object>(
  filepath: string,
  content: T,
  controller?: AbortController,
): Promise<void> {
  await writeTextFile(filepath, JSON.stringify(content), controller);
}

export async function writeYamlFile<T extends object>(
  filepath: string,
  content: T,
  controller?: AbortController,
): Promise<void> {
  await writeTextFile(filepath, dump(content), controller);
}

export async function updateTextFile(
  filepath: string,
  updater: ((value: string) => string) | ((value: string) => Promise<string>),
  controller?: AbortController,
): Promise<void> {
  const content = await updater(await readTextFile(filepath, controller));
  await writeTextFile(filepath, content, controller);
}

export async function updateJsonFile<T extends object>(
  filepath: string,
  updater: ((value: T) => T) | ((value: T) => Promise<T>),
  controller?: AbortController,
): Promise<void> {
  const content = await updater(await readJsonFile<T>(filepath, controller));
  await writeJsonFile(filepath, content, controller);
}

export async function updateYamlFile<T extends object>(
  filepath: string,
  updater: ((value: T) => T) | ((value: T) => Promise<T>),
  controller?: AbortController,
): Promise<void> {
  const content = await updater(await readYamlFile<T>(filepath, controller));
  await writeYamlFile(filepath, content, controller);
}
