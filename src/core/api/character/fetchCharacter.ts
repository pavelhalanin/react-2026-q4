import type { fetchCharacterDto } from './fetchCharacter.dto';
import { getGraphqlCharacter } from './getGraphqlCharacter';

export const fetchCharacter = async (
  id: number,
  signal: AbortSignal,
): Promise<fetchCharacterDto> => {
  const graphql = getGraphqlCharacter(id);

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
  const data = json as fetchCharacterDto;
  return data;
};
