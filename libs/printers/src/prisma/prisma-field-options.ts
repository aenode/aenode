import { codify } from '@aenode/codify';
import { names } from '@aenode/names';
import type { ModelField } from '@aenode/schema';
import { joinWords } from '../common/join.js';

export function prismaFieldOptions(field: ModelField) {
  const options = new Set<string>();

  if (field.unique) {
    options.add('@unique');
  }

  const { snake: mapName } = names(field.name);

  if (field.generated === 'autoincrement') {
    options.add('@default(autoincrement())');
  } else if (field.generated === 'uuid4') {
    options.add('@default(uuid(4))');
  } else if (field.generated === 'uuid7') {
    options.add('@default(uuid(7))');
  } else if (field.defaultValue) {
    options.add(`@default(${codify(field.defaultValue)})`);
  }

  if (mapName !== field.name) {
    options.add(`@map("${mapName}")`);
  }

  if (field.maxLength !== undefined) {
    options.add(`@db.VarChar(${field.maxLength})`);
  }

  return joinWords(...options);
}
