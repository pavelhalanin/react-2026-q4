import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { getCharactersHref } from '../../core/pagination/getCharactersHref';
import { getCurrentPage } from '../../core/pagination/getCurrentPage';
import { useCharactersState } from '../../state/characters/useCharactersState';
import { fetchCharacters } from '../../core/api/characters/fetchCharacters/fetchCharacters';
import type { FetchCharacterResponseDto } from '../../core/api/characters/Character.dto';
import { CharacterPageContent } from '../../components/CharacterPageContent/CharacterPageContent';
import { useSearch } from '../../hook/useSearch/useSearch';

export const CharactersPage = (): ReactNode => {
  const { page, details } = useParams();
  const { patchCharacters } = useCharactersState();
  const { search } = useSearch();
  const [lastPage, setLastPage] = useState<number>(1);

  const currentPage = useMemo(() => getCurrentPage(page), [page]);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const startFetchCharacters = async (): Promise<void> => {
      patchCharacters({ error: null, isLoading: true, currentPage });
      try {
        const data = (await fetchCharacters(
          currentPage,
          search,
          signal,
        )) as FetchCharacterResponseDto;
        setLastPage(Number(data.data.characters.info.pages));
        patchCharacters({ error: null, isLoading: false, currentPage, data });
      } catch (exception) {
        if (exception instanceof DOMException && exception.name === 'AbortError') return;
        patchCharacters({ error: String(exception), isLoading: false, currentPage });
      }
    };

    void startFetchCharacters();
    return (): void => controller.abort();
  }, [currentPage, search, patchCharacters]);

  if (Number(page) !== Number(currentPage)) {
    return (
      <Navigate
        to={getCharactersHref({ page: currentPage, details: Number(details), search })}
        replace
      />
    );
  }

  return <CharacterPageContent lastPage={lastPage} />;
};
