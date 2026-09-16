function greatestLengths(lines: string[]): number[] {
  const result: number[] = [];
  for (const line of lines) {
    const words = line.split(' ');

    const wordLengs = words.map((e, index) => [index, e.length]);

    for (const [index, length] of wordLengs) {
      if (result[index]) {
        if (result[index] < length) {
          result[index] = length;
        }
      } else {
        result[index] = length;
      }
    }
  }
  return result;
}

export function trim(text: string) {
  return text.replace(/\s{1,}/g, ' ');
}

export function alignAndJoinLines(lines: string[], indent = 2): string {
  const wordLengths = greatestLengths(lines);
  return lines
    .map(trim)
    .filter((e) => e)
    .map((e) =>
      e
        .split(' ')
        .map((word, index) => word.padEnd(wordLengths[index]))
        .join(' ')
        .trim()
        .padStart(indent),
    )
    .join('\n');
}

export function joinLines(lines: string[], indent?: number): string {
  return lines
    .map((e) => {
      if (indent) {
        const result = trim(e);
        return result.padStart(result.length + indent);
      }

      return trim(e);
    })
    .filter((e) => e)
    .join('\n');
}

export function concat(...words: string[]) {
  return words.join('');
}

export function joinWords(...words: string[]): string {
  return words.map(trim).join(' ');
}
