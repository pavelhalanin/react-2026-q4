import type { fetchLastPageForCharactersDto } from './fetchLastPageForCharacters.dto';

export const fetchLastPageForCharacters = async (): Promise<number> => {
  const graphql = `
    query GetCharacters {
      characters(page: 1) {
        info {
          pages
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
    const text = await response.text();
    throw new Error(`HTTP ${httpStatus}\n${text}`);
  }

  const json = await response.json();
  const data = json as fetchLastPageForCharactersDto;
  const lastPage = data.data.characters.info.pages || 1;
  return lastPage;
};
