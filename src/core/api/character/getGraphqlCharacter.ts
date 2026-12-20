export const getGraphqlCharacter = (id: number): string => {
  return `
     query GetCharacter {
      character(id: ${id}) {
        id
    		name
    		status
    		species
    		type
    		gender
    		origin {
    		  id
    		}
    		location {
    		  id
          name
          type
          dimension
          created
    		}
    		image
    		episode {
    		  id
          name
          air_date
          episode
          created
    		}
    		created
      }
    }
  `;
};
