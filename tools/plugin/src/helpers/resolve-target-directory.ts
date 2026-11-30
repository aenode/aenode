import { type Tree, normalizePath } from '@nx/devkit';
import path from 'node:path';

/** Resolve `directory` from where the user ran the command, as a workspace-root-relative path. */
export function resolveTargetDirectory(tree: Tree, directory: string): string {
  const invokedFrom = process.env['INIT_CWD'] ?? process.cwd();
  const absolute = path.resolve(invokedFrom, directory); // also handles absolute input
  const relative = path.relative(tree.root, absolute);

  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error(
      `"${directory}" resolves outside the workspace root (${tree.root}).`,
    );
  }
  return normalizePath(relative);
}
