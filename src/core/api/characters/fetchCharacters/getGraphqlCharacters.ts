export const getGraphqlCharacters = (page: number): string => {
  return `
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
};
