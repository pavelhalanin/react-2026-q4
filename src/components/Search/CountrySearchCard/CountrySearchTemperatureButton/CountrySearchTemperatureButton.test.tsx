import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act, waitFor, type RenderResult } from '@testing-library/react';
import { CountrySearchTemperatureButton } from './CountrySearchTemperatureButton';
import {
  TemperatureStateProvider,
  useTemperatureState,
} from '../../../../state/temperature/TemperatureState';
import { fetchTemperature } from '../../../../core/api/temperatures/fetchTemperature';
import type { CountryDto } from '../../../../core/api/countries/countries.dto';
import type { TemperatureDto } from '../../../../core/api/temperatures/temperature.dto';
import type { ReactNode } from 'react';
import userEvent from '@testing-library/user-event';
import type { TemperatureUnitContextValue } from '../../../../state/temperatureUnit/TemperatureUnitState';

const user = userEvent.setup();

vi.mock('../../../../core/api/temperatures/fetchTemperature', () => ({
  fetchTemperature: vi.fn(),
}));

vi.mock('../../../../state/temperatureUnit/TemperatureUnitState', () => ({
  useTemperatureUnitState: (): TemperatureUnitContextValue => ({
    temperatureUnitState: { temperatureUnit: 'celsius' },
    setTemperatureUnitState: vi.fn(),
  }),
}));

const mockedFetchTemperature = vi.mocked(fetchTemperature);

const country = {
  latitude: 1,
  longitude: 2,
} as unknown as CountryDto;

const temperature = {
  current: { temperature_2m: 20 },
} as unknown as TemperatureDto;

const StateSpy = (): ReactNode => {
  const { temperetureState } = useTemperatureState();
  return (
    <div>
      <span data-testid="selected">{JSON.stringify(temperetureState.selectedCountry)}</span>
      <span data-testid="error">{String(temperetureState.error)}</span>
      <span data-testid="loading">{String(temperetureState.isLoading)}</span>
      <span data-testid="data">{JSON.stringify(temperetureState.data)}</span>
    </div>
  );
};

const renderWithProvider = (): RenderResult =>
  render(
    <TemperatureStateProvider>
      <CountrySearchTemperatureButton country={country} />
      <StateSpy />
    </TemperatureStateProvider>,
  );

describe('CountrySearchTemperatureButton', () => {
  beforeEach(() => {
    mockedFetchTemperature.mockReset();
    vi.stubGlobal('scrollTo', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('on success sets selectedCountry, data, clears error and stops loading', async () => {
    mockedFetchTemperature.mockResolvedValueOnce(temperature);

    renderWithProvider();

    await act(async () => {
      await user.click(screen.getByRole('button', { name: 'Show temperature' }));
    });

    await waitFor(() => {
      expect(screen.getByTestId('loading').textContent).toBe('false');
    });

    expect(mockedFetchTemperature).toHaveBeenCalledTimes(1);
    expect(mockedFetchTemperature).toHaveBeenCalledWith(1, 2, 'celsius');
    expect(screen.getByTestId('selected').textContent).toBe(JSON.stringify(country));
    expect(screen.getByTestId('data').textContent).toBe(JSON.stringify(temperature));
    expect(screen.getByTestId('error').textContent).toBe('null');
  });

  it('on error stores the error message, clears data and stops loading', async () => {
    mockedFetchTemperature.mockRejectedValueOnce(new Error('HTTP 500'));

    renderWithProvider();

    await act(async () => {
      await user.click(screen.getByRole('button', { name: 'Show temperature' }));
    });

    await waitFor(() => {
      expect(screen.getByTestId('loading').textContent).toBe('false');
    });

    expect(screen.getByTestId('error').textContent).toBe('Error: HTTP 500');
    expect(screen.getByTestId('data').textContent).toBe('null');
    expect(screen.getByTestId('selected').textContent).toBe(JSON.stringify(country));
  });
});
