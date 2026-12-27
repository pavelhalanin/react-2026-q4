import { HttpStatus } from '@/utils/api/types';

export const apiFetch = async <T>(uri: string): Promise<T> => {
  const response = await fetch(uri);

  const status = response.status;
  if (status !== HttpStatus.ok) {
    throw new Error(`HTTP ${status}`);
  }

  const json = await response.json();

  return json as T;
};
