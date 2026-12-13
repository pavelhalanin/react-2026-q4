import type { CountryDto } from '../../core/api/countries/countries.dto';

export interface CountriesResultDto {
  search: string;
  error: string | null;
  isLoading: boolean;
  data: Array<CountryDto>;
}
