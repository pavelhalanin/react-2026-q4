import { createContext, useContext, useState, type ReactNode } from 'react';
import { useLocalStorage } from '../../hook/useLocalStorage/useLocalStorage';

export interface SearchContextValue {
  searchState: string;
  updateSearchState: (newValue: string) => void;
}

const SearchContext = createContext<SearchContextValue | null>(null);

interface SearchStateProviderDto {
  children: ReactNode;
}

export const SearchStateProvider = (props: SearchStateProviderDto): ReactNode => {
  const { getItem, setItem } = useLocalStorage('search');

  const unknowSearch = getItem();
  if (!unknowSearch) {
    setItem('');
  }
  const savedSearch = String(getItem());

  const [searchState, setSearchState] = useState<string>(savedSearch);

  const updateSearchState = (newValue: string): void => {
    setItem(newValue);
    setSearchState(newValue);
  };

  return (
    <SearchContext.Provider value={{ searchState, updateSearchState }}>
      {props.children}
    </SearchContext.Provider>
  );
};

export const useSearchState = (): SearchContextValue => {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error('useSearchState must be used within SearchStateProvider');
  return ctx;
};
