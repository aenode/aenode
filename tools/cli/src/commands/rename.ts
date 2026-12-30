import { files } from '@aenode/fs';
import { Command } from 'commander';
import { execFile } from 'node:child_process';
import { cwd } from 'node:process';
import { promisify } from 'node:util';

const exec = promisify(execFile);

async function isGitRepo(dir: string): Promise<boolean> {
  try {
    await exec('git', ['status', '--porcelain'], { cwd: dir });

    return true;
  } catch {
    return false;
  }
}
async function isGitClean(dir: string): Promise<boolean> {
  const { stdout } = await exec('git', ['status', '--porcelain'], { cwd: dir });
  return stdout.trim() === '';
}

export function rename(program: Command): void {
  program
    .command('rename')
    .option('-r, --recursive', 'Recursive', false)
    .option('-s, --suffix <string>', 'File name suffix')
    .action(async ({ suffix, recursive }, command: Command) => {
      const root = cwd();

      const isGit = await isGitRepo(root);
      const clean = await isGitClean(root).catch((e: Error) =>
        command.error(`Git check failed: ${e.message}`),
      );

      if (isGit) {
        if (!clean) {
          command.error('Uncommitted changes. Commit or stash them first.');
        }
      }

      console.table({ suffix, recursive });
      for await (const file of files(root, recursive)) {
        console.log(file);
      }
    });
}
