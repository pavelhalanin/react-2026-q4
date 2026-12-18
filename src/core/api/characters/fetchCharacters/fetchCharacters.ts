import type { fetchCharactersDto } from './fetchCharacters.dto';

export const fetchCharacters = async (page: number): Promise<fetchCharactersDto> => {
  const graphql = `
    query GetCharacters {
      characters(page: ${page}) {
        info {
          count
          pages
          next
          prev
        }
        results {
          id
          name
          status
          species
          type
          gender
          origin {
            name
            dimension
          }
          location {
            name
          }
          image
        }
      }
    }
  `;

  const url = 'https://rickandmortyapi.graphcdn.app/';
  const response = await fetch(url, {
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
