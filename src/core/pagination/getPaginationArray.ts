export const getPaginationArray = (lastPage: number, currentPage: number): Array<number> => {
  let page: number = currentPage;
  page = Math.max(page, 1);
  page = Math.min(page, lastPage);

  const array: Array<number> = [];

  for (let i = page - 2; array.length < 5 && i <= lastPage; i += 1) {
    if (i < 1) {
      continue;
    }

    array.push(i);
  }

  for (let i = array[0] - 1; i > 1 && array.length < 5; i -= 1) {
    array.unshift(i);
  }

  return array;
};
