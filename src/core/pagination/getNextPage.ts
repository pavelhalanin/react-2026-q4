export const getNextPage = (page: number, maxPage: number): number => {
  if (!Number.isInteger(maxPage)) {
    return 1;
  }

  if (!Number.isInteger(page)) {
    return 1;
  }

  if (page + 1 > maxPage) {
    return maxPage;
  }

  if (page < 1) {
    return 1;
  }

  return page + 1;
};
