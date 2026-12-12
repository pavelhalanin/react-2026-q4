import type { ReactNode } from 'react';

interface CountriyRowDto {
  title: string;
  value: unknown;
}

export const CountryRow = (props: CountriyRowDto): ReactNode => {
  if (!props.value) {
    return null;
  }

  return (
    <tr>
      <td>{props.title}:</td>
      <td>{String(props.value)}</td>
    </tr>
  );
};
