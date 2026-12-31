export type Names = {
  kebab: string;
  camel: string;
  snake: string;
  pascal: string;
  title: string;
  sentence: string;
  constant: string;
};

export function names(): Names {
  return {
    camel: '',
    constant: '',
    kebab: '',
    snake: '',
    pascal: '',
    sentence: '',
    title: '',
  };
}
