import { join } from 'node:path';
import { cwd } from 'node:process';

export function projectFilePath() {
  return join(projectPath(), 'aenode.yaml');
}

export function workingDirectory() {
  return join(cwd());
}
export function projectPath() {
  return join(workingDirectory(), 'project');
}

export function modelsPath() {
  return join(projectPath(), 'models');
}

export function enumsPath() {
  return join(projectPath(), 'enums');
}

export function objectsPath() {
  return join(projectPath(), 'objects');
}

export function jucntionsPath() {
  return join(projectPath(), 'junctions');
}

export function templatesPath() {
  return join('../templates/project');
}
