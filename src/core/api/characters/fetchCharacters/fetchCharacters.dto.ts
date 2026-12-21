import type { CharacterDto } from '../Character.dto';

export interface fetchCharactersDto {
  data: {
    characters: {
      info: {
        count: number | null;
        pages: number | null;
        next: number | null;
        prev: number | null;
      };
      results: Array<CharacterDto>;
    };
  };
}
