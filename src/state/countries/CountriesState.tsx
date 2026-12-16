import { useCallback, useState } from 'react';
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

  const patchCountriesResult = useCallback((patch: Partial<CountriesResultDto>) => {
    setCountriesResult((prev) => ({ ...prev, ...patch }));
  }, []);

  return { countriesResult, setCountriesResult, patchCountriesResult };
};
