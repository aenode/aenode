import { opendir } from 'node:fs/promises';
import { join } from 'node:path';
import { Readable } from 'node:stream';

async function* walk(root: string, recursive: boolean): AsyncGenerator<string> {
  const dir = await opendir(root, { recursive });
  for await (const e of dir) {
    yield join(e.parentPath, e.name);
  }
}
async function* walkFile(root: string, recursive: boolean): AsyncGenerator<string> {
  const dir = await opendir(root, { recursive });
  for await (const e of dir) {
    if (e.isFile()) yield join(e.parentPath, e.name);
  }
}
async function* walkDir(root: string, recursive: boolean): AsyncGenerator<string> {
  const dir = await opendir(root, { recursive });
  for await (const e of dir) {
    if (e.isDirectory()) yield join(e.parentPath, e.name);
  }
}

export function readdir(root: string, recursive = false): Readable {
  return Readable.from(walk(root, recursive));
}

/**
 * ## Example
 *
 * ````ts
 * for await (const filepath of files(root)){
 *    console.log(filepath)
 * }
 *
 * ````
 * @param root
 * @param recursive
 * @returns
 */
export function files(root: string, recursive = false): Readable {
  return Readable.from(walkFile(root, recursive));
}

export function dirs(root: string, recursive = false): Readable {
  return Readable.from(walkDir(root, recursive));
}
