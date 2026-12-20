export const getGraphqlCharacters = (page: number, search?: string): string => {
  const name = String(search || '').replaceAll(`"`, `\\"`);
  return `
    query GetCharacters {
      characters(page: ${page}, filter: {name: "${name}"}) {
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
};
