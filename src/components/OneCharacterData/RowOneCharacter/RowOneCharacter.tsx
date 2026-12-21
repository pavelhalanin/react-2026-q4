import type { ReactNode } from 'react';

interface RowOneCharacterProps {
  name: string;
  value?: string | number | null;
}

export const RowOneCharacter = (props: RowOneCharacterProps): ReactNode => {
  if (!props.value) {
    return null;
  }

  return (
    <tr>
      <td>{props.name}</td>
      <td>{props.value}</td>
    </tr>
  );
};
