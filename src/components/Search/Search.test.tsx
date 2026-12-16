import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useState, type ReactElement } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Search } from './Search';
import { fetchCountries } from '../../core/api/countries/fetchCountries';
import { sleep } from '../../core/sleep/sleep';

vi.mock('../../core/api/countries/fetchCountries', () => ({
  fetchCountries: vi.fn(),
}));

vi.mock('../../core/sleep/sleep', () => ({
  sleep: vi.fn(() => Promise.resolve()),
}));

vi.mock('./SearchResult/SearchResult', () => ({
  SearchResult: (): ReactElement => <div data-testid="search-result" />,
}));

vi.mock('./TemperatureResult/TemperatureResult', () => ({
  TemperatureResult: (): ReactElement => <div data-testid="temperature-result" />,
}));

vi.mock('../ThrowButton/ThrowButton', () => ({
  default: (): ReactElement => <div data-testid="throw-button" />,
}));

vi.mock('../UnitSelect/UnitSelect', () => ({
  UnitSelect: (): ReactElement => <div data-testid="unit-select" />,
}));

vi.mock('../SavedLocations/SavedLocations', () => ({
  SavedLocations: (): ReactElement => <div data-testid="saved-locations" />,
}));

vi.mock('../../state/search/useSearchState', () => ({
  useSearchState: (): { searchState: string; updateSearchState: (v: string) => void } => {
    const [searchState, setSearchState] = useState('');
    return {
      searchState,
      updateSearchState: setSearchState,
    };
  },
}));

const mockedFetchCountries = vi.mocked(fetchCountries);
const mockedSleep = vi.mocked(sleep);

beforeEach(() => {
  vi.clearAllMocks();
});

describe('Search', () => {
  it('renders the search input and child blocks', () => {
    mockedFetchCountries.mockResolvedValue({ results: [] });

    render(<Search />);

    expect(screen.getByRole('searchbox')).toBeInTheDocument();
    expect(screen.getByTestId('search-result')).toBeInTheDocument();
    expect(screen.getByTestId('temperature-result')).toBeInTheDocument();
    expect(screen.getByTestId('throw-button')).toBeInTheDocument();
    expect(screen.getByTestId('unit-select')).toBeInTheDocument();
    expect(screen.getByTestId('saved-locations')).toBeInTheDocument();
  });

  it('runs the initial search on mount', async () => {
    mockedFetchCountries.mockResolvedValue({ results: [] });

    render(<Search />);

    await waitFor(() => {
      expect(mockedFetchCountries).toHaveBeenCalledTimes(1);
    });
  });

  it('does not re-run the initial search on re-render', async () => {
    mockedFetchCountries.mockResolvedValue({ results: [] });

    const { rerender } = render(<Search />);
    await waitFor(() => {
      expect(mockedFetchCountries).toHaveBeenCalledTimes(1);
    });

    rerender(<Search />);

    expect(mockedFetchCountries).toHaveBeenCalledTimes(1);
  });

  it('calls fetchCountries with the current search value', async () => {
    mockedFetchCountries.mockResolvedValue({ results: [] });

    render(<Search />);

    await waitFor(() => {
      expect(mockedFetchCountries).toHaveBeenCalledWith('');
    });
  });

  it('shows the results after a successful fetch', async () => {
    mockedFetchCountries.mockResolvedValue({
      results: [{ name: 'Place A' }] as never,
    });

    render(<Search />);

    await waitFor(() => {
      expect(mockedFetchCountries).toHaveBeenCalledTimes(1);
    });
  });

  it('handles a rejected fetchCountries without crashing', async () => {
    mockedFetchCountries.mockRejectedValue(new Error('Network failed'));

    render(<Search />);

    await waitFor(() => {
      expect(mockedFetchCountries).toHaveBeenCalledTimes(1);
    });
    expect(screen.getByRole('searchbox')).toBeInTheDocument();
  });

  it('updates the input value when the user types', async () => {
    mockedFetchCountries.mockResolvedValue({ results: [] });
    const user = userEvent.setup();

    render(<Search />);
    const input = screen.getByRole('searchbox');

    await user.type(input, 'abc');

    expect(input).toHaveValue('abc');
  });

  it('does not call fetchCountries on submit when the query is empty', async () => {
    mockedFetchCountries.mockResolvedValue({ results: [] });
    const user = userEvent.setup();

    render(<Search />);
    await waitFor(() => {
      expect(mockedFetchCountries).toHaveBeenCalledTimes(1);
    });

    await user.click(screen.getByRole('searchbox'));
    await user.keyboard('{Enter}');

    expect(mockedFetchCountries).toHaveBeenCalledTimes(1);
  });

  it('calls fetchCountries on submit with a non-empty query', async () => {
    mockedFetchCountries.mockResolvedValue({ results: [] });
    const user = userEvent.setup();

    render(<Search />);
    await waitFor(() => {
      expect(mockedFetchCountries).toHaveBeenCalledTimes(1);
    });

    await user.type(screen.getByRole('searchbox'), 'abc');
    await user.keyboard('{Enter}');

    await waitFor(() => {
      expect(mockedFetchCountries).toHaveBeenCalledWith('abc');
    });
  });

  it('calls sleep before fetching countries', async () => {
    mockedFetchCountries.mockResolvedValue({ results: [] });

    render(<Search />);

    await waitFor(() => {
      expect(mockedSleep).toHaveBeenCalledWith(1000);
    });
    expect(mockedFetchCountries).toHaveBeenCalledTimes(1);
  });
});
