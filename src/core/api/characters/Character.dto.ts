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
