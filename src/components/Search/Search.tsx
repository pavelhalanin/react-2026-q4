import { useState, type ReactNode, type SubmitEvent } from 'react';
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

export const Search = (): ReactNode => {
  const { countriesResult, patchCountriesResult } = useCountriesResult();
  const [search, setSearch] = useState<string>('');

  const onSubmit = async (event: SubmitEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    if (search.length === 0) {
      patchCountriesResult({ search, error: null, isLoading: false, data: [] });
      return;
    }

    try {
      patchCountriesResult({ search, error: null, isLoading: true });
      await sleep(1000);
      const data = (await fetchCountries(search)) as CountryFetchResultDto;
      patchCountriesResult({
        search,
        error: null,
        isLoading: false,
        data: data.results,
      });
    } catch (exception) {
      patchCountriesResult({ error: String(exception), isLoading: false });
    }
  };

  return (
    <div>
      <ThrowButton />
      <UnitSelect />
      <form onSubmit={onSubmit}>
        <input
          type="search"
          className={styles.input}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </form>
      <div style={{ marginTop: '8px' }}>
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
    <div style={{ display: 'flex', gap: '8px' }}>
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
