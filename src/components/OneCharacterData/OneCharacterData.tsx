import type { ReactNode } from 'react';
import { useCharacterState } from '../../state/character/useCharacterState';
import { DangerAlert } from '../Alert/DangerAlert/DangerAlert';
import { InfoAlert } from '../Alert/InfoAlert/InfoAlert';
import { CharacterCloseDetailsButton } from '../CharactersPagination/CharacterCloseDetailsButton/CharacterCloseDetailsButton';
import styles from './OneCharacterData.module.css';
import { RowOneCharacter } from './RowOneCharacter/RowOneCharacter';

export const OneCharacterData = (): ReactNode => {
  const { character } = useCharacterState();

  if (character.error) {
    return <DangerAlert>{character.error}</DangerAlert>;
  }

  if (character.isLoading) {
    return <InfoAlert>Loading {character.id}</InfoAlert>;
  }

  const data = character.data.data.character;
  if (!data) {
    return <InfoAlert>Not data</InfoAlert>;
  }

  return (
    <>
      <CharacterCloseDetailsButton />
      <div className={styles.card__image_block}>
        <img src={data.image} alt="" />
      </div>
      <table>
        <tbody>
          <RowOneCharacter name="id" value={data?.id} />
          <RowOneCharacter name="Name" value={data?.name} />
          <RowOneCharacter name="Gender" value={data?.gender} />
          <RowOneCharacter name="Status" value={data?.status} />
          <RowOneCharacter name="Location" value={data?.location?.name} />
          <RowOneCharacter name="Type" value={data?.type} />
        </tbody>
      </table>
    </>
  );
};
