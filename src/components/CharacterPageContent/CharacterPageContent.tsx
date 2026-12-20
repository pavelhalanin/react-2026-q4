import { Outlet, useParams } from 'react-router-dom';
import styles from './CharacterPageContent.module.css';
import { useSetFirstPage } from '../../hook/useSetFirstPage/useSetFirstPage';
import type { ReactNode } from 'react';
import { CharactersPagination } from '../CharactersPagination/CharactersPagination';
import { CharacterCards } from '../CharacterCards/CharacterCards';

interface CharacterPageContentProps {
  lastPage: number;
  setSearch: (newValue: string) => void;
}

export const CharacterPageContent = (props: CharacterPageContentProps): ReactNode => {
  const { details } = useParams();
  const { setFirstPage } = useSetFirstPage();

  return (
    <div className={styles.character_page__content}>
      <div className={styles.character_page__cards_block} data-open={details ? '' : undefined}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            props.setSearch(String(formData.get('search') ?? ''));
            setFirstPage();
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
