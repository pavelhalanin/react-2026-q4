export interface fetchCharacterDto {
  data: {
    character: OneCharacterDto | null;
  };
}

export interface OneCharacterDto {
  id: string;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: {
    id: string;
  };
  location: {
    id: string;
    name: string;
    type: string;
    dimension: string;
    created: string;
  };
  image: string;
  episode: Array<{
    id: string;
    name: string;
    air_date: string;
    episode: string;
    created: string;
  }>;
  created: string;
}

export interface OneCharacterStateDto {
  id?: number;
  error: string | null;
  isLoading: boolean;
  data: fetchCharacterDto;
}
