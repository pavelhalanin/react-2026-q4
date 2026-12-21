import { Outlet, useParams } from 'react-router-dom';
import styles from './CharacterPageContent.module.css';
import type { ReactNode } from 'react';
import { CharactersPagination } from '../CharactersPagination/CharactersPagination';
import { CharacterCards } from '../CharacterCards/CharacterCards';
import { useSearch } from '../../hook/useSearch/useSearch';

interface CharacterPageContentProps {
  lastPage: number;
}

export const CharacterPageContent = (props: CharacterPageContentProps): ReactNode => {
  const { details } = useParams();
  const { setSearch } = useSearch();

  return (
    <div className={styles.character_page__content}>
      <div className={styles.character_page__cards_block} data-open={details ? '' : undefined}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            setSearch(String(formData.get('search') ?? ''));
          }}
        >
          <input type="search" name="search" />
          <button className="btn btn-sm btn-success">Search</button>
        </form>
        <CharactersPagination lastPage={props.lastPage} />
        <CharacterCards />
      </div>
      <div className={styles.character_page__details_block} data-open={details ? '' : undefined}>
        <Outlet />
      </div>
    </div>
  );
};
