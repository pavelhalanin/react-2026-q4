export interface CharacterDto {
  id: string;
  name: string;
  status: 'Alive' | 'unknown' | 'Dead' | string;
  species: string;
  type: string;
  gender: 'Male' | 'Female' | 'unknown' | 'Genderless' | string;
  origin: {
    name: string;
    dimension: string | null;
  };
  location: {
    name: string;
  };
  image: string;
}

export interface CharacterStateDto {
  currentPage: number;
  error: string | null;
  isLoading: boolean;
  data: FetchCharacterResponseDto;
}

export interface FetchCharacterResponseDto {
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
