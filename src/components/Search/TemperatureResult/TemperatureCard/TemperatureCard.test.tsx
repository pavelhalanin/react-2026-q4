import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { TemperatureCard } from './TemperatureCard';
import { useTemperatureState } from '../../../../state/temperature/TemperatureState';
import type { TemperatureDto } from '../../../../core/api/temperatures/temperature.dto';
import type { CountryDto } from '../../../../core/api/countries/countries.dto';
import type { ReactNode } from 'react';
import type { InfoAlertDto } from '../../../Alert/InfoAlert/InfoAlert';
import type { CountriyRowDto } from '../../CountrySearchCard/CountryRow/CountryRow';
import type { SavedLocationContextValue } from '../../../../state/savedLocation/savedLocation';

vi.mock('../../../../state/temperature/TemperatureState', () => ({
  useTemperatureState: vi.fn(),
}));

vi.mock('../../../../core/api/countries/getCountryImageSrc', () => ({
  getCountryImageSrc: vi.fn(),
}));

vi.mock('../../../../state/savedLocation/savedLocation', () => ({
  useSavedLocationState: (): SavedLocationContextValue => ({
    savedLocations: [],
    addSavedLocation: vi.fn(),
    refetch: vi.fn(),
    removeSavedLocation: vi.fn(),
  }),
}));

vi.mock('../../../Alert/InfoAlert/InfoAlert', () => ({
  InfoAlert: ({ children }: InfoAlertDto): ReactNode => (
    <div data-testid="info-alert">{children}</div>
  ),
}));

vi.mock('../../CountrySearchCard/CountryRow/CountryRow', () => ({
  CountryRow: ({ title, value, postValue }: CountriyRowDto): ReactNode => {
    if (!value) return null;
    return (
      <tr data-testid={`country-row-${title}`}>
        <td>{title}:</td>
        <td>
          {String(value)}
          {postValue ? ` ${postValue}` : ''}
        </td>
      </tr>
    );
  },
}));

vi.mock('../../CountrySearchCard/CountryGeoRow/CountryGeoRow', () => ({
  CountryGeoRow: ({
    title,
    latitude,
    longitude,
  }: {
    title: string;
    latitude: number;
    longitude: number;
  }): ReactNode => (
    <tr data-testid={`geo-row-${title}`}>
      <td>{title}:</td>
      <td>
        {latitude}, {longitude}
      </td>
    </tr>
  ),
}));

const mockedUseTemperatureState = vi.mocked(useTemperatureState);

const country = {
  latitude: 1,
  longitude: 2,
} as unknown as CountryDto;

const temperature = {
  current: {
    temperature_2m: 20,
  },
  current_units: {
    temperature_2m: '°C',
  },
} as unknown as TemperatureDto;

const mockState = (next: {
  selectedCountry?: CountryDto | null;
  data?: TemperatureDto | null;
}): void => {
  mockedUseTemperatureState.mockReturnValue({
    temperetureState: {
      selectedCountry: next.selectedCountry ?? null,
      error: null,
      isLoading: false,
      data: next.data ?? null,
    },
    patchTemperatureState: vi.fn(),
  });
};

describe('TemperatureCard', () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('renders nothing when data is null', () => {
    mockState({ selectedCountry: country, data: null });
    const { container } = render(<TemperatureCard />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders the card when data and country are present', () => {
    mockState({ selectedCountry: country, data: temperature });
    render(<TemperatureCard />);

    expect(screen.getByTestId('info-alert')).toBeInTheDocument();
  });
});
