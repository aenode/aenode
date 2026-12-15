import { join } from 'node:path';
import { cwd } from 'node:process';

export function projectRoot() {
  return join(cwd(), 'project');
}

export function modelsRoot() {
  return join(projectRoot(), 'models');
}

export function enumsRoot() {
  return join(projectRoot(), 'enums');
}

export function junctionsRoot() {
  return join(projectRoot(), 'junctions');
}

export function templateRoot() {
  return join('../templates/project');
}
