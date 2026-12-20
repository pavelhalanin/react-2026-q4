import type { ReactNode } from 'react';
import { CharactersPrevPageButton } from './CharactersPrevPageButton/CharactersPrevPageButton';
import { CharactersPaginationLink } from './CharactersPaginationLink/CharactersPaginationLink';
import styles from './CharactersPagination.module.css';
import { CharactersNextPageButton } from './CharactersNextPageButton/CharactersNextPageButton';

export const CharactersPagination = (): ReactNode => {
  const lastPage = 42;

  return (
    <div className={styles.pagination__block}>
      <CharactersPrevPageButton />
      <CharactersPaginationLink lastPage={lastPage} />
      <CharactersNextPageButton lastPage={lastPage} />
    </div>
  );
};
