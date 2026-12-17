import type { ReactNode } from 'react';

export interface CountriyRowDto {
  title: string;
  value: unknown;
  postValue?: unknown;
}

export const CountryRow = (props: CountriyRowDto): ReactNode => {
  if (!props.value) {
    return null;
  }

  return (
    <tr>
      <td>{props.title}:</td>
      <td>
        {String(props.value)}
        {props.postValue ? ` ${props.postValue}` : ''}
      </td>
    </tr>
  );
};
