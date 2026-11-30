import { workspaceRoot } from '@nx/devkit';
import { relative } from 'node:path';
import { cwd } from 'node:process';

export function currentWorkingDirectory() {
  return relative(cwd(), workspaceRoot);
}
