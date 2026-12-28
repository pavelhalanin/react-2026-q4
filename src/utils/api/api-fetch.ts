import { HttpStatus } from '@/utils/api/types';
import { sleep } from '@/utils/sleep/sleep';

export const apiFetch = async <T>(uri: string): Promise<T> => {
  const response = await fetch(uri);
  await sleep(1000);

  const status = response.status;
  if (status !== HttpStatus.ok) {
    throw new Error(`HTTP ${status}`);
  }

  const json = await response.json();

  return json as T;
};
