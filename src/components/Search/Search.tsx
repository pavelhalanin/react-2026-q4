import { useState, type ReactNode, type SubmitEvent } from 'react';
import type { CountryFetchResultDto } from '../../core/api/countries/countries.dto';
import { fetchCountries } from '../../core/api/countries/fetchCountries';
import type { CountriesResultDto } from './Search.dto';
import { SearchResult } from './SearchResult/SearchResult';
import { sleep } from '../../core/sleep/sleep';
import styles from './Search.module.css';

export const Search = (): ReactNode => {
  const [countriesResult, setCountriesResult] = useState<CountriesResultDto>({
    search: '',
    error: null,
    isLoading: false,
    data: [],
  });

  const patch = (next: Partial<CountriesResultDto>): void =>
    setCountriesResult((prev) => ({ ...prev, ...next }));

  const onSubmit = async (event: SubmitEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get('search');
    const search = String(value);

    if (search.length === 0) {
      patch({ search, error: null, isLoading: false, data: [] });
      return;
    }

    try {
      patch({ search, error: null, isLoading: true });
      await sleep(1000);
      const data = (await fetchCountries(search)) as CountryFetchResultDto;
      patch({ search, error: null, isLoading: false, data: data.results });
    } catch (exception) {
      patch({ error: String(exception), isLoading: false });
    }
  };

  return (
    <div>
      <form onSubmit={onSubmit}>
        <input type="search" name="search" className={styles.input} />
      </form>
      <div className={styles.search_result_block}>
        <SearchResult {...countriesResult} />
      </div>
    </div>
  );
};
