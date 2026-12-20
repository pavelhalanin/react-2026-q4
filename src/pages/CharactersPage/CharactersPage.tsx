import { useEffect, type ReactNode } from 'react';
import { Navigate, Outlet, useParams } from 'react-router-dom';
import { getCharactersHref } from '../../core/pagination/getCharactersHref';
import { CharactersPagination } from '../../components/CharactersPagination/CharactersPagination';
import { getCurrentPage } from '../../core/pagination/getCurrentPage';
import { useCharactersState } from '../../state/characters/useCharactersState';
import { fetchCharacters } from '../../core/api/characters/fetchCharacters/fetchCharacters';
import type { FetchCharacterResponseDto } from '../../core/api/characters/Character.dto';
import { CharacterCards } from '../../components/CharacterCards/CharacterCards';
import styles from './CharactersPage.module.css';

export const CharactersPage = (): ReactNode => {
  const { page, details } = useParams();
  const { patchCharacters } = useCharactersState();

  const currentPage = getCurrentPage(page);

  const startFetchCharacters = async (controller: AbortSignal): Promise<void> => {
    patchCharacters({ error: null, isLoading: true, currentPage });
    try {
      const data = (await fetchCharacters(currentPage, controller)) as FetchCharacterResponseDto;
      patchCharacters({ error: null, isLoading: false, currentPage, data });
    } catch (exception) {
      if (exception instanceof DOMException && exception.name === 'AbortError') return;
      patchCharacters({ error: String(exception), isLoading: false, currentPage });
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    void startFetchCharacters(signal);
    return (): void => controller.abort();
  }, [page]);

  if (Number(page) !== Number(currentPage)) {
    return <Navigate to={getCharactersHref(currentPage, Number(details))} replace />;
  }

  return (
    <div className={styles.character_page__content}>
      <div className={styles.character_page__cards_block} data-open={details ? '' : undefined}>
        <CharactersPagination />
        <CharacterCards />
      </div>
      <div className={styles.character_page__details_block} data-open={details ? '' : undefined}>
        <Outlet />
      </div>
    </div>
  );
};
