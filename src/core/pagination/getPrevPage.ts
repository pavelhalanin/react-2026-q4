export const getPrevPage = (page: number): number => {
  if (!Number.isInteger(page)) {
    return 1;
  }

  if (page - 1 < 1) {
    return 1;
  }

  return page - 1;
};
