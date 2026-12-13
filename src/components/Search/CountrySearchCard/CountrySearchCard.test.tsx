import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { CountrySearchCard } from './CountrySearchCard';
import type { CountryDto } from '../../../core/api/countries/countries.dto';
import type { ReactNode } from 'react';
import type { TemperatureContextValue } from '../../../state/temperature/TemperatureState';
import type { TemperatureUnitContextValue } from '../../../state/temperatureUnit/TemperatureUnitState';

vi.mock('../../../core/api/countries/getCountryImageSrc', () => ({
  getCountryImageSrc: vi.fn((code: string) => `https://example.com/${code}.png`),
}));

vi.mock('./CountryGeoRow/CountryGeoRow', () => ({
  CountryGeoRow: (): ReactNode => null,
}));

vi.mock('./CountryRow/CountryRow', () => ({
  CountryRow: (): ReactNode => null,
}));

vi.mock('../../../state/temperature/TemperatureState', () => ({
  useTemperatureState: (): TemperatureContextValue => ({
    temperetureState: { selectedCountry: null, error: null, isLoading: false, data: null },
    patchTemperatureState: vi.fn(),
  }),
}));

vi.mock('../../../state/temperatureUnit/TemperatureUnitState', () => ({
  useTemperatureUnitState: (): TemperatureUnitContextValue => ({
    temperatureUnitState: { temperatureUnit: 'celsius' },
    setTemperatureUnitState: vi.fn(),
  }),
}));

const createCountry = (overrides: Partial<CountryDto> = {}): CountryDto =>
  ({
    country_code: 'BY',
    ...overrides,
  }) as CountryDto;

describe('CountrySearchCard', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders image with src from getCountryImageSrc(country_code)', () => {
    const { container } = render(<CountrySearchCard {...createCountry()} />);

    const img = container.querySelector('img');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', 'https://example.com/BY.png');
  });
});
