export function importDefinition(values: string[], from: string) {
  return `import { ${values} } from '${from}';`;
}
