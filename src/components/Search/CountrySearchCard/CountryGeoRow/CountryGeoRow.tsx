import type { ReactNode } from 'react';

interface CountriyGeoRowDto {
  title: string;
  latitude?: number;
  longitude?: number;
}

export const CountryGeoRow = (_props: CountriyGeoRowDto): ReactNode => {
  throw new Error('Not implemented');
};
