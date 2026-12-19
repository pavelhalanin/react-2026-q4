export const getCharactersHref = (page?: number, details?: number): string => {
  let p: number = page || 1;
  if (p < 1) {
    p = 1;
  }

  if (details) {
    return `/characters/${p}/${details}`;
  }

  return `/characters/${p}`;
};
