import { useCallback, useEffect, type ReactNode, type SubmitEvent } from 'react';
import type { CountryFetchResultDto } from '../../core/api/countries/countries.dto';
import { fetchCountries } from '../../core/api/countries/fetchCountries';
import { SearchResult } from './SearchResult/SearchResult';
import { sleep } from '../../core/sleep/sleep';
import styles from './Search.module.css';
import { useCountriesResult } from '../../state/countries/CountriesState';
import { TemperatureResult } from './TemperatureResult/TemperatureResult';
import ThrowButton from '../ThrowButton/ThrowButton';
import { UnitSelect } from '../UnitSelect/UnitSelect';
import { SavedLocations } from '../SavedLocations/SavedLocations';
import type { CountriesResultDto } from './Search.dto';
import { useSearchState } from '../../state/search/useSearchState';

export const Search = (): ReactNode => {
  const { countriesResult, patchCountriesResult } = useCountriesResult();
  const { searchState: search, updateSearchState } = useSearchState();

  const runSearch = useCallback(
    async (query: string): Promise<void> => {
      try {
        patchCountriesResult({ search: query, error: null, isLoading: true });
        await sleep(1000);
        const data = (await fetchCountries(query)) as CountryFetchResultDto;
        patchCountriesResult({ search: query, error: null, isLoading: false, data: data.results });
      } catch (exception) {
        patchCountriesResult({ error: String(exception), isLoading: false });
      }
    },
    [patchCountriesResult],
  );

  const initRun = (): void => {
    if (search) {
      runSearch(search);
    }
  };

  useEffect(() => {
    initRun();
  }, []);

  const onSubmit = async (event: SubmitEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    if (search.length === 0) {
      patchCountriesResult({ search, error: null, isLoading: false, data: [] });
      return;
    }

    await runSearch(search);
  };

  return (
    <div>
      <div style={{ paddingBottom: '8px' }}>
        <ThrowButton />
        <UnitSelect />
      </div>
      <form onSubmit={onSubmit}>
        <input
          type="search"
          className={styles.input}
          value={search}
          onChange={(event) => updateSearchState(event.target.value)}
        />
      </form>
      <div style={{ marginTop: '4px' }}>
        <TemperatureResult />
      </div>
      <SearhBottomPart countriesResult={countriesResult} />
    </div>
  );
};

interface SearchBottomPartPropsDto {
  countriesResult: CountriesResultDto;
}

const SearhBottomPart = (props: SearchBottomPartPropsDto): ReactNode => {
  return (
    <div style={{ display: 'flex', gap: '8px', paddingTop: '8px' }}>
      <div style={{ width: '50%' }}>
        <div>Search result</div>
        <SearchResult {...props.countriesResult} />
      </div>
      <div style={{ width: '50%' }}>
        <div>Saved locations</div>
        <SavedLocations />
      </div>
    </div>
  );
};
