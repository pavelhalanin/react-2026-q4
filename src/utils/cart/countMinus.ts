export const countMinus = (prevCount: number) => {
  if (!Number.isInteger(prevCount)) {
    return 1;
  }

  if (prevCount - 1 < 1) {
    return 1;
  }

  return prevCount - 1;
};
