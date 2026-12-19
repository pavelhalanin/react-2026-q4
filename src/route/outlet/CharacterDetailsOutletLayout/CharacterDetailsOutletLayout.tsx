import type { ReactNode } from 'react';
import { useParams } from 'react-router-dom';

export default function CharacterDetailsOutletLayout(): ReactNode {
  const { page, details } = useParams();

  return (
    <div>
      page=({page}) details=({details})
    </div>
  );
}
