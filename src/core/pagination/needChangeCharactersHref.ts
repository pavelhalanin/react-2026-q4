export const needChangeCharactersHref = (page?: number): boolean => {
  if (isNaN(Number(page))) {
    return true;
  }

  if (Number(page) < 1) {
    return true;
  }

  return false;
};
