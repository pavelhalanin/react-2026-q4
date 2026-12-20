import type { ReactNode } from 'react';
import { useParams } from 'react-router-dom';

export default function CharacterDetailsOutletLayout(): ReactNode {
  const { details } = useParams();

  return <div>details=({details})</div>;
}
