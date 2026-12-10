export const join = (delimeter: string, ...args: string[]) =>
  args
    .filter((e) => e.trim())
    .filter((e) => e)
    .join(delimeter)
    .trim();
