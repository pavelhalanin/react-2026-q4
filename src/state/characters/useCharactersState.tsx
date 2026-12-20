import { createContext, useContext, useState, type ReactNode } from 'react';
import type { CharacterDto } from '../../core/api/characters/Character.dto';

export interface CharactersContextValue {
  characters: Array<CharacterDto>;
  updateCharacters: (newValue: Array<CharacterDto>) => void;
}

const CharactersContext = createContext<CharactersContextValue | null>(null);

interface CharacterStateProviderProps {
  children: ReactNode;
}

export const CharactersStateProvider = (props: CharacterStateProviderProps): ReactNode => {
  const [characters, setCharacters] = useState<Array<CharacterDto>>([]);

  const updateCharacters = (newValue: Array<CharacterDto>): void => {
    setCharacters(() => newValue);
  };

  return (
    <CharactersContext.Provider value={{ characters, updateCharacters }}>
      {props.children}
    </CharactersContext.Provider>
  );
};

export const useCharactersState = (): CharactersContextValue => {
  const ctx = useContext(CharactersContext);
  if (!ctx) throw new Error('useCharactersState must be used within CharactersStateProvider');
  return ctx;
};
