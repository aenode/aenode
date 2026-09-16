export function isPlainObject(value: unknown): value is object {
  if (value && value.toString) {
    return value.toString() === '[object Object]';
  }
  return false;
}

export function codify(value: unknown, delimeter = "'"): string {
  switch (typeof value) {
    case 'undefined': {
      return 'undefined';
    }
    case 'string': {
      return `${delimeter}${value}${delimeter}`;
    }
    case 'bigint': {
      return `${value.toString()}n`;
    }
    case 'boolean':
      return value.toString();
    case 'symbol':
      return `Symbol(${codify(value.description)})`;
    case 'number': {
      if (isNaN(value)) {
        return `Number('NaN')`;
      }
      return value.toString();
    }
    case 'object': {
      if (value === null) {
        return 'null';
      } else if (value instanceof Array) {
        const result = value.map((e) => codify(e)).join(', ');
        return ['[', result, ']'].filter((e) => e).join('');
      } else if (value instanceof String) {
        return codify(String(value));
      } else if (value instanceof Number) {
        return codify(Number(value));
      } else if (value instanceof Boolean) {
        return codify(Boolean(value));
      } else if (value instanceof Date) {
        return codify(`new Date(${value.toISOString()})`);
      } else if (value instanceof BigInt) {
        return `${value.toString()}n`;
      } else if (value instanceof Buffer) {
        return `Buffer.from(${codify(value.toJSON().data)})`;
      } else if (isPlainObject(value)) {
        const result = Object.entries(value)
          .map(([key, value]) => {
            return `${key}: ${codify(value)}`;
          })
          .join(',');

        return ['{', result, '}'].filter((e) => e).join(' ');
      }
      break;
    }
    case 'function': {
      return value.toString();
    }
  }

  return 'some';
}
