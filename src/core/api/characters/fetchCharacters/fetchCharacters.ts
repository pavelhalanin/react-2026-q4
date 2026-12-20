import type { fetchCharactersDto } from './fetchCharacters.dto';
import { getGraphqlCharacters } from './getGraphqlCharacters';

export const fetchCharacters = async (
  page: number,
  search: string,
  signal: AbortSignal,
): Promise<fetchCharactersDto> => {
  const graphql = getGraphqlCharacters(page, search);

  const url = 'https://rickandmortyapi.graphcdn.app/';
  const response = await fetch(url, {
    signal,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: graphql,
    }),
  });

  const httpStatus = response.status;
  if (httpStatus !== 200) {
    throw new Error(`${httpStatus}`);
  }

  const json = await response.json();
  const data = json as fetchCharactersDto;
  return data;
};
