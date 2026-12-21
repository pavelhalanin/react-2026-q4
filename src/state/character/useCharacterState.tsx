import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { OneCharacterStateDto } from '../../core/api/character/fetchCharacter.dto';

export interface CharacterContextValue {
  character: OneCharacterStateDto;
  patchCharacter: (newValue: Partial<OneCharacterStateDto>) => void;
}

const CharacterContext = createContext<CharacterContextValue | null>(null);

interface CharacterStateProviderProps {
  children: ReactNode;
}

export const CharacterStateProvider = (props: CharacterStateProviderProps): ReactNode => {
  const [character, setCharacter] = useState<OneCharacterStateDto>({
    id: undefined,
    error: null,
    isLoading: false,
    data: {
      data: {
        character: null,
      },
    },
  });

  const patchCharacter = useCallback((patch: Partial<OneCharacterStateDto>) => {
    setCharacter((prev) => ({ ...prev, ...patch }));
  }, []);

  return (
    <CharacterContext.Provider value={{ character, patchCharacter }}>
      {props.children}
    </CharacterContext.Provider>
  );
};

export const useCharacterState = (): CharacterContextValue => {
  const ctx = useContext(CharacterContext);
  if (!ctx) throw new Error('useCharacterState must be used within CharacterStateProvider');
  return ctx;
};
