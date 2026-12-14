interface useLocalStorageDto {
  setItem: (value: unknown) => void;
  getItem: () => unknown;
  removeItem: () => void;
}

export const useLocalStorage = (key: string): useLocalStorageDto => {
  const setItem = (value: unknown): void => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.info(error);
    }
  };

  const getItem = (): unknown => {
    try {
      const item = window.localStorage.getItem(key);

      if (item === null) {
        return null;
      }

      return JSON.parse(item) as unknown;
    } catch (error) {
      console.info(error);
      return null;
    }
  };

  const removeItem = (): void => {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.info(error);
    }
  };

  return { setItem, getItem, removeItem };
};
