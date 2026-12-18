import type { fetchCharactersDto } from './fetchCharacters.dto';

export const fetchCharacters = (_page: number): Promise<fetchCharactersDto> => {
  throw new Error('Not implemented');
};
