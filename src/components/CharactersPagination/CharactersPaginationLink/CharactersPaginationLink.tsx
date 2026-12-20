import { Link, useParams } from 'react-router-dom';
import { getPaginationArray } from '../../../core/pagination/getPaginationArray';
import styles from './CharactersPaginationLink.module.css';
import { getCurrentPage } from '../../../core/pagination/getCurrentPage';

interface CharactersPaginationLinkProps {
  lastPage: number;
}

export const CharactersPaginationLink = (props: CharactersPaginationLinkProps) => {
  const { page } = useParams();

  const currentPage = getCurrentPage(page);

  const lastPage = props.lastPage;

  return (
    <ul className={styles.pagination}>
      {getPaginationArray(lastPage, currentPage).map((e) => {
        return (
          <li key={e}>
            <Link
              to={`/characters/${e}`}
              className={e === currentPage ? styles['pagination__a--active-page'] : ''}
            >
              {e}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};
