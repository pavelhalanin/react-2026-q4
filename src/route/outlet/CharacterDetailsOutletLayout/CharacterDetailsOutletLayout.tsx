import { useEffect, type ReactNode } from 'react';
import { useParams } from 'react-router-dom';
import type { fetchCharacterDto } from '../../../core/api/character/fetchCharacter.dto';
import { fetchCharacter } from '../../../core/api/character/fetchCharacter';
import { useCharacterState } from '../../../state/character/useCharacterState';
import { OneCharacterData } from '../../../components/OneCharacterData/OneCharacterData';

export default function CharacterDetailsOutletLayout(): ReactNode {
  const { details } = useParams();
  const { patchCharacter } = useCharacterState();

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const startFetchCharacters = async (): Promise<void> => {
      const id = Number(details);
      try {
        patchCharacter({ error: null, isLoading: true, id });
        const data = (await fetchCharacter(id, signal)) as fetchCharacterDto;
        patchCharacter({ error: null, isLoading: false, id, data });
      } catch (exception) {
        if (exception instanceof DOMException && exception.name === 'AbortError') return;
        patchCharacter({ error: String(exception), isLoading: false, id });
      }
    };

    void startFetchCharacters();
    return (): void => controller.abort();
  }, [details, patchCharacter]);

  return <OneCharacterData />;
}
