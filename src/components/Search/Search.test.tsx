import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Search } from './Search';
import type { CountriesResultDto } from './Search.dto';
import { fetchCountries } from '../../core/api/countries/fetchCountries';
import { sleep } from '../../core/sleep/sleep';
import type { ReactNode } from 'react';
import type { TemperatureContextValue } from '../../state/temperature/TemperatureState';
import type { UnitContextValue } from '../../state/unit/useUnitState';
import type { SavedLocationContextValue } from '../../state/savedLocation/savedLocation';

vi.mock('../../core/api/countries/fetchCountries', () => ({
  fetchCountries: vi.fn(),
}));

vi.mock('../../core/sleep/sleep', () => ({
  sleep: vi.fn(() => Promise.resolve()),
}));

vi.mock('./SearchResult/SearchResult', () => ({
  SearchResult: (props: CountriesResultDto): ReactNode => (
    <div data-testid="search-result">
      <span data-testid="sr-search">{props.search}</span>
      <span data-testid="sr-error">{String(props.error)}</span>
      <span data-testid="sr-loading">{String(props.isLoading)}</span>
      <span data-testid="sr-data">{JSON.stringify(props.data)}</span>
    </div>
  ),
}));

vi.mock('../../state/temperature/TemperatureState', () => ({
  useTemperatureState: (): TemperatureContextValue => ({
    temperetureState: { selectedCountry: null, error: null, isLoading: false, data: null },
    patchTemperatureState: vi.fn(),
  }),
}));

vi.mock('../../state/unit/useUnitState', () => ({
  useUnitState: (): UnitContextValue => ({
    unitState: 'metric',
    setUnitState: vi.fn(),
  }),
}));

vi.mock('../../state/savedLocation/savedLocation', () => ({
  useSavedLocationState: (): SavedLocationContextValue => ({
    savedLocations: [],
    addSavedLocation: vi.fn(),
    removeSavedLocation: vi.fn(),
  }),
}));

const getResultProps = (): { search: string; error: string; isLoading: string; data: string } => ({
  search: screen.getByTestId('sr-search').textContent,
  error: screen.getByTestId('sr-error').textContent,
  isLoading: screen.getByTestId('sr-loading').textContent,
  data: screen.getByTestId('sr-data').textContent,
});

describe('Search', () => {
  it('does not call fetchCountries when the search query is empty', async () => {
    const user = userEvent.setup();
    render(<Search />);

    await user.type(screen.getByRole('searchbox'), '{Enter}');

    expect(fetchCountries).not.toHaveBeenCalled();
    expect(sleep).not.toHaveBeenCalled();
    expect(getResultProps().isLoading).toBe('false');
  });

  it('calls fetchCountries with the query and renders the returned results', async () => {
    const user = userEvent.setup();
    const payload = { results: [{ id: 1, name: 'Belarus' }] };
    vi.mocked(fetchCountries).mockResolvedValueOnce(payload);

    render(<Search />);

    await user.type(screen.getByRole('searchbox'), 'Belarus{Enter}');

    await vi.waitFor(() => {
      expect(fetchCountries).toHaveBeenCalledWith('Belarus');
    });

    expect(getResultProps()).toEqual({
      search: 'Belarus',
      error: 'null',
      isLoading: 'false',
      data: JSON.stringify(payload.results),
    });
  });

  it('shows the error and stops loading', async () => {
    const user = userEvent.setup();
    vi.mocked(fetchCountries).mockRejectedValueOnce(new Error('HTTP 500'));

    render(<Search />);

    await user.type(screen.getByRole('searchbox'), 'Belarus{Enter}');

    await vi.waitFor(() => {
      expect(getResultProps().error).toBe('Error: HTTP 500');
    });
    expect(getResultProps().isLoading).toBe('false');
  });
});
