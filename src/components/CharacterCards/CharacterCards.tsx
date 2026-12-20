import type { ReactNode } from 'react';
import { CharacterCard } from './CharacterCard/CharacterCard';
import styles from './CharacterCards.module.css';
import { useCharactersState } from '../../state/characters/useCharactersState';
import { DangerAlert } from '../Alert/DangerAlert/DangerAlert';
import { InfoAlert } from '../Alert/InfoAlert/InfoAlert';

export const CharacterCards = (): ReactNode => {
  const { characters } = useCharactersState();

  if (characters.error) {
    return <DangerAlert>{characters.error}</DangerAlert>;
  }

  if (characters.isLoading) {
    return <InfoAlert>Loading {characters.currentPage} page</InfoAlert>;
  }

  const lastPage = Number(characters.data.data.characters.info.pages);
  const currentPage = characters.currentPage;
  const array = characters.data.data.characters.results;

  if (array.length === 0) {
    return <InfoAlert>Nothing found for the entered query</InfoAlert>;
  }

  return (
    <>
      <div>
        Current page: {currentPage} of {lastPage}
      </div>
      <div className={styles.cards}>
        {array.map((e) => {
          return <CharacterCard key={e.id} data={e} />;
        })}
      </div>
    </>
  );
};
