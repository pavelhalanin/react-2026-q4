import type { ReactNode } from 'react';

interface DangerAlertDto {
  children: ReactNode;
}

export const DangerAlert = (_props: DangerAlertDto): ReactNode => {
  throw new Error('Not implemented');
};
