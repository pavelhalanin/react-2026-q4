import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { SearchResult } from './SearchResult';
import type { CountriesResultDto } from '../Search.dto';
import type { ReactNode } from 'react';

vi.mock('../../Alert/DangerAlert/DangerAlert', () => ({
  DangerAlert: ({ children }: { children: React.ReactNode }): ReactNode => (
    <div data-testid="danger-alert">{children}</div>
  ),
}));

vi.mock('../../Alert/InfoAlert/InfoAlert', () => ({
  InfoAlert: ({ children }: { children: React.ReactNode }): ReactNode => (
    <div data-testid="info-alert">{children}</div>
  ),
}));

vi.mock('../CountrySearchCard/CountrySearchCard', () => ({
  CountrySearchCard: ({ name }: { name: string }): ReactNode => (
    <div data-testid="country-card">{name}</div>
  ),
}));

const createProps = (overrides: Partial<CountriesResultDto> = {}): CountriesResultDto =>
  ({
    error: null,
    isLoading: false,
    search: '',
    data: undefined,
    ...overrides,
  }) as CountriesResultDto;

describe('SearchResult', () => {
  afterEach(() => {
    cleanup();
  });

  it('error state', () => {
    render(<SearchResult {...createProps({ error: 'Network error' })} />);

    expect(screen.getByTestId('danger-alert')).toHaveTextContent('Network error');
    expect(screen.queryByTestId('info-alert')).not.toBeInTheDocument();
    expect(screen.queryByTestId('country-card')).not.toBeInTheDocument();
  });

  it('loading state"', () => {
    render(<SearchResult {...createProps({ isLoading: true })} />);

    expect(screen.getByTestId('info-alert')).toHaveTextContent('Loading...');
    expect(screen.queryByTestId('danger-alert')).not.toBeInTheDocument();
  });

  it('empty search', () => {
    render(<SearchResult {...createProps({ search: '' })} />);

    expect(screen.getByTestId('info-alert')).toHaveTextContent(
      'Enter a country and press Enter. For example, Belarus.',
    );
  });

  it('nothing found', () => {
    render(<SearchResult {...createProps({ search: 'Belarusssss', data: undefined })} />);

    const alert = screen.getByTestId('info-alert');
    expect(alert).toHaveTextContent('Nothing found');
    expect(alert).toHaveTextContent('Yor searched for: "Belarusssss"');
  });

  it('results list', () => {
    render(
      <SearchResult
        {...createProps({
          search: 'Ber',
          data: [
            { id: 1, name: 'Berlin' },
            { id: 2, name: 'Bern' },
          ] as never,
        })}
      />,
    );

    const cards = screen.getAllByTestId('country-card');
    expect(cards).toHaveLength(2);
    expect(cards[0]).toHaveTextContent('Berlin');
    expect(cards[1]).toHaveTextContent('Bern');
  });
});
