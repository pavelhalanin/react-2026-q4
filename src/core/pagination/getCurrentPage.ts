export const getCurrentPage = (page?: string): number => {
  let p = Number(page);
  if (!Number.isInteger(p)) {
    return 1;
  }

  if (p < 1) {
    return 1;
  }

  return p;
};
