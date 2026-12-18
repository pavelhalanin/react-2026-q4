export interface fetchLastPageForCharactersDto {
  data: {
    characters: {
      info: {
        pages: number | null;
      };
    };
  };
}
