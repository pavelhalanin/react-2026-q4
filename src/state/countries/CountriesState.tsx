import { useState } from 'react';
import type { CountriesResultDto } from '../../components/Search/Search.dto';

interface UseCountriesResultDto {
  countriesResult: CountriesResultDto;
  setCountriesResult: React.Dispatch<React.SetStateAction<CountriesResultDto>>;
  patchCountriesResult: (next: Partial<CountriesResultDto>) => void;
}

export const useCountriesResult = (): UseCountriesResultDto => {
  const [countriesResult, setCountriesResult] = useState<CountriesResultDto>({
    search: '',
    error: null,
    isLoading: false,
    data: [],
  });

  const patchCountriesResult = (next: Partial<CountriesResultDto>): void =>
    setCountriesResult((prev) => ({ ...prev, ...next }));

  return { countriesResult, setCountriesResult, patchCountriesResult };
};
