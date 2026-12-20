import type { ReactNode } from 'react';
import { useParams } from 'react-router-dom';
import { CharacterCloseDetailsButton } from '../../../components/CharactersPagination/CharacterCloseDetailsButton/CharacterCloseDetailsButton';

export default function CharacterDetailsOutletLayout(): ReactNode {
  const { details } = useParams();

  return (
    <>
      <CharacterCloseDetailsButton />
      <div>details=({details})</div>
    </>
  );
}
