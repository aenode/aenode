export function printImport(values: string[], from: string) {
  return `import { ${values} } from '${from}';`;
}
