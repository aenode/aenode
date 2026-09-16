import { codify } from '@aenode/codify';
import { names } from '@aenode/names';
import type { NoneRelationModelField } from '@aenode/schema';
import { joinWords } from '../common/join.js';

export function prismaFieldOptions(field: NoneRelationModelField) {
  const options = new Set<string>();

  if (field.unique) {
    options.add('@unique');
  }

  const { snake } = names(field.name);

  if (snake !== field.name) {
    options.add(`@map("${snake}")`);
  }

  if (field.generated === 'uuid4') {
    options.add('@default(uuid(4))');
  } else if (field.generated === 'uuid7') {
    options.add('@default(uuid(7))');
  } else if (field.defaultValue) {
    options.add(`@default(${codify(field.defaultValue)})`);
  }

  if (field.maxLength) {
    options.add(`@db.VarChar(${field.maxLength})`);
  }

  return joinWords(...options);
}
