export type Names = {
  name: string;
  snake: string;
  kebab: string;
  camel: string;
  pascal: string;
  title: string;
  sentence: string;
  constant: string;
  slug: string;
};

export function deepTrim(name: string) {
  return name.replace(/[\s]{1,}/g, ' ').trim();
}

export function normalizePascalSquence(name: string) {
  return name.replace(/([a-z])([A-Z])/g, '$1_$2');
}

export function normalizeDelimeter(name: string) {
  return name
    .replace(/[^\w]{1,}/g, ' ')
    .split(' ')
    .filter((e) => e.trim())
    .join('_');
}

export function lowerFirst(name: string) {
  return name[0].toLowerCase() + name.slice(1);
}

export function upperFirst(name: string) {
  return name[0].toUpperCase() + name.slice(1);
}

/**
 * Replace all occurance of the delimeters (_, -, \s) with a single underscore (_) and lowercase the text
 *
 * @param name
 * @returns snakecase name
 */
export function normalizeName(name: string): string {
  return normalizePascalSquence(normalizeDelimeter(deepTrim(name))).toLowerCase();
}

export function names(name: string): Names {
  const snake = normalizeName(name);

  const words = snake.split('_');

  const kebab = words.join('-');
  const constant = snake.toUpperCase();
  const pascal = words.map((e) => upperFirst(e)).join('');
  const camel = lowerFirst(pascal);
  const sentence = words.join(' ');
  const title = words.map((e) => upperFirst(e)).join(' ');
  const slug = kebab.replace(/[^\w\-]{1,}/g, '');

  return {
    name,
    camel,
    constant,
    kebab,
    snake,
    pascal,
    sentence,
    title,
    slug,
  };
}
