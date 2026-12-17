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

  const searchCountries = useCallback(
    async (query: string, controller: AbortSignal): Promise<void> => {
      patchCountriesResult({ search: query, error: null, isLoading: true });
      try {
        await sleep(1000);
        const data = (await fetchCountries(query, controller)) as CountryFetchResultDto;
        patchCountriesResult({ search: query, error: null, isLoading: false, data: data.results });
      } catch (exception) {
        if (exception instanceof DOMException && exception.name === 'AbortError') return;
        patchCountriesResult({ error: String(exception), isLoading: false });
      }
    },
    [patchCountriesResult],
  );

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    void searchCountries(search, signal);
    return (): void => controller.abort();
  }, [search, searchCountries]);

  const onSubmit = async (event: SubmitEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (search.length === 0) {
      patchCountriesResult({ search, error: null, isLoading: false, data: [] });
      return;
    }
    const controller = new AbortController();
    await searchCountries(search, controller.signal);
  };

  return (
    <SearchHtml
      onSubmit={onSubmit}
      countriesResult={countriesResult}
      search={search}
      updateSearchState={updateSearchState}
    />
  );
};

interface SearchHtmlPropsDto {
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => Promise<void>;
  search: string;
  countriesResult: CountriesResultDto;
  updateSearchState: (newValue: string) => void;
}

const SearchHtml = (props: SearchHtmlPropsDto): ReactNode => {
  return (
    <div>
      <div style={{ paddingBottom: '8px' }}>
        <ThrowButton />
        <UnitSelect />
      </div>
      <form onSubmit={props.onSubmit} className="d-flex">
        <input
          type="search"
          className={styles.input}
          value={props.search}
          onChange={(event) => props.updateSearchState(event.target.value)}
        />
        <button
          className="btn btn-success"
          style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
        >
          Search
        </button>
      </form>
      <div style={{ marginTop: '4px' }}>
        <TemperatureResult />
      </div>
      <SearhBottomPart countriesResult={props.countriesResult} />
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
