import type { ReactNode } from 'react';
import type { CharacterDto } from '../../../core/api/characters/Character.dto';
import styles from './CharacterCard.module.css';
import { Link, useParams } from 'react-router-dom';
import { getCurrentPage } from '../../../core/pagination/getCurrentPage';
import { useSearch } from '../../../hook/useSearch/useSearch';

interface CharacterCardProps {
  data: CharacterDto;
}

export const CharacterCard = (props: CharacterCardProps): ReactNode => {
  const { page } = useParams();
  const { search } = useSearch();
  const currentPage = getCurrentPage(page);
  const e = props.data;

  return (
    <Link to={`/characters/${currentPage}/${e.id}?search=${search}`} className={styles.card}>
      <div className={styles.card__image_block}>
        <img src={e.image} alt="" />
      </div>
      <div className={styles.card__name_block}>{e.name}</div>
    </Link>
  );
};
