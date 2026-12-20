import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { CharacterStateDto } from '../../core/api/characters/Character.dto';

export interface CharactersContextValue {
  characters: CharacterStateDto;
  patchCharacters: (newValue: Partial<CharacterStateDto>) => void;
}

const CharactersContext = createContext<CharactersContextValue | null>(null);

interface CharactersStateProviderProps {
  children: ReactNode;
}

export const CharactersStateProvider = (props: CharactersStateProviderProps): ReactNode => {
  const [characters, setCharacters] = useState<CharacterStateDto>({
    currentPage: 1,
    error: null,
    isLoading: false,
    data: {
      data: {
        characters: {
          info: {
            count: null,
            next: null,
            pages: null,
            prev: null,
          },
          results: [],
        },
      },
    },
  });

  const patchCharacters = useCallback((patch: Partial<CharacterStateDto>) => {
    setCharacters((prev) => ({ ...prev, ...patch }));
  }, []);

  return (
    <CharactersContext.Provider value={{ characters, patchCharacters }}>
      {props.children}
    </CharactersContext.Provider>
  );
};

export const useCharactersState = (): CharactersContextValue => {
  const ctx = useContext(CharactersContext);
  if (!ctx) throw new Error('useCharactersState must be used within CharactersStateProvider');
  return ctx;
};
