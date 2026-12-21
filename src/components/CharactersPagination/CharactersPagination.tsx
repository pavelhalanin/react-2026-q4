import type { ReactNode } from 'react';
import { CharactersPrevPageButton } from './CharactersPrevPageButton/CharactersPrevPageButton';
import { CharactersPaginationLink } from './CharactersPaginationLink/CharactersPaginationLink';
import styles from './CharactersPagination.module.css';
import { CharactersNextPageButton } from './CharactersNextPageButton/CharactersNextPageButton';

interface CharactersPaginationProps {
  lastPage: number;
}

export const CharactersPagination = (props: CharactersPaginationProps): ReactNode => {
  if (props.lastPage < 1) {
    return null;
  }

  return (
    <div className={styles.pagination__block}>
      <CharactersPrevPageButton />
      <CharactersPaginationLink lastPage={props.lastPage} />
      <CharactersNextPageButton lastPage={props.lastPage} />
    </div>
  );
};
