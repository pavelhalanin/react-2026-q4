import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactElement, ReactNode } from 'react';
import { SavedLocations } from './SavedLocations';
import { useSavedLocationState } from '../../state/savedLocation/savedLocation';
import { WeatherCode } from '../WeatherCode/WeatherCode';

vi.mock('../../state/savedLocation/savedLocation', () => ({
  useSavedLocationState: vi.fn(),
}));

vi.mock('../Alert/InfoAlert/InfoAlert', () => ({
  InfoAlert: ({ children }: { children: ReactNode }): ReactElement => (
    <div data-testid="info-alert">{children}</div>
  ),
}));

vi.mock('../Search/CountrySearchCard/GeoButton/GeoButton', () => ({
  GeoButton: (): ReactElement => <div data-testid="geo-button" />,
}));

vi.mock('../WeatherCode/WeatherCode', () => ({
  WeatherCode: vi.fn(),
}));

vi.mock('../../icons/TrashIcon', () => ({
  TrashIcon: (): ReactElement => <span data-testid="trash-icon" />,
}));

const mockedUseSavedLocationState = vi.mocked(useSavedLocationState);
const mockedWeatherCode = vi.mocked(WeatherCode);

const makeLocation = (over: Record<string, unknown> = {}): Record<string, unknown> => ({
  id: 'id-1',
  name: 'Place A',
  latitude: 10.5,
  longitude: 20.5,
  units: 'metric' as const,
  status: 'success' as const,
  weather: { tempC: 20, code: 1000, fetchedAt: 1 },
  ...over,
});

beforeEach(() => {
  vi.clearAllMocks();
  mockedWeatherCode.mockReturnValue({
    label: 'Clear',
    icon: <span data-testid="weather-icon" />,
  });
  mockedUseSavedLocationState.mockReturnValue({
    savedLocations: [],
    removeSavedLocation: vi.fn(),
  } as never);
});

describe('SavedLocations', () => {
  it('shows an empty-state alert when there are no saved locations', () => {
    render(<SavedLocations />);

    expect(screen.getByTestId('info-alert')).toHaveTextContent('No saved locations');
    expect(screen.queryByTestId('geo-button')).not.toBeInTheDocument();
  });

  it('renders one card per saved location', () => {
    mockedUseSavedLocationState.mockReturnValue({
      savedLocations: [
        makeLocation({ id: 'id-1', name: 'Place A' }),
        makeLocation({ id: 'id-2', name: 'Place B' }),
      ],
      removeSavedLocation: vi.fn(),
    } as never);

    render(<SavedLocations />);

    expect(screen.getByText('Place A')).toBeInTheDocument();
    expect(screen.getByText('Place B')).toBeInTheDocument();
    expect(screen.getAllByTestId('geo-button')).toHaveLength(2);
    expect(screen.getAllByTestId('trash-icon')).toHaveLength(2);
  });

  it('does not render the empty-state alert when there are saved locations', () => {
    mockedUseSavedLocationState.mockReturnValue({
      savedLocations: [makeLocation()],
      removeSavedLocation: vi.fn(),
    } as never);

    render(<SavedLocations />);

    expect(screen.queryByTestId('info-alert')).not.toBeInTheDocument();
  });

  it('renders the location name and temperature with metric units', () => {
    mockedUseSavedLocationState.mockReturnValue({
      savedLocations: [
        makeLocation({
          name: 'Place A',
          units: 'metric',
          weather: { tempC: 20, code: 1000, fetchedAt: 1 },
        }),
      ],
      removeSavedLocation: vi.fn(),
    } as never);

    render(<SavedLocations />);

    expect(screen.getByText('Place A')).toBeInTheDocument();
    expect(screen.getByText(/20/u)).toBeInTheDocument();
    expect(screen.getByText(/°C/u)).toBeInTheDocument();
  });

  it('renders the temperature with imperial units', () => {
    mockedUseSavedLocationState.mockReturnValue({
      savedLocations: [
        makeLocation({ units: 'imperial', weather: { tempC: 68, code: 1000, fetchedAt: 1 } }),
      ],
      removeSavedLocation: vi.fn(),
    } as never);

    render(<SavedLocations />);

    expect(screen.getByText(/68/u)).toBeInTheDocument();
    expect(screen.getByText(/°F/u)).toBeInTheDocument();
  });

  it('renders the weather icon and label from WeatherCode', () => {
    mockedUseSavedLocationState.mockReturnValue({
      savedLocations: [makeLocation({ weather: { tempC: 20, code: 42, fetchedAt: 1 } })],
      removeSavedLocation: vi.fn(),
    } as never);

    render(<SavedLocations />);

    expect(mockedWeatherCode).toHaveBeenCalledWith(42);
    expect(screen.getByTestId('weather-icon')).toBeInTheDocument();
    expect(screen.getByText('Clear')).toBeInTheDocument();
  });

  it('calls WeatherCode with undefined when weather is missing', () => {
    mockedUseSavedLocationState.mockReturnValue({
      savedLocations: [makeLocation({ weather: undefined })],
      removeSavedLocation: vi.fn(),
    } as never);

    render(<SavedLocations />);

    expect(mockedWeatherCode).toHaveBeenCalledWith(undefined);
  });

  it('calls removeSavedLocation with the location id when Remove is clicked', async () => {
    const removeSavedLocation = vi.fn();
    mockedUseSavedLocationState.mockReturnValue({
      savedLocations: [makeLocation({ id: 'id-42', name: 'Place A' })],
      removeSavedLocation,
    } as never);
    const user = userEvent.setup();

    render(<SavedLocations />);
    await user.click(screen.getByRole('button', { name: /remove location/iu }));

    expect(removeSavedLocation).toHaveBeenCalledTimes(1);
    expect(removeSavedLocation).toHaveBeenCalledWith('id-42');
  });

  it('calls removeSavedLocation with the correct id for each card', async () => {
    const removeSavedLocation = vi.fn();
    mockedUseSavedLocationState.mockReturnValue({
      savedLocations: [
        makeLocation({ id: 'id-1', name: 'Place A' }),
        makeLocation({ id: 'id-2', name: 'Place B' }),
      ],
      removeSavedLocation,
    } as never);
    const user = userEvent.setup();

    render(<SavedLocations />);
    const buttons = screen.getAllByRole('button', { name: /remove location/iu });
    await user.click(buttons[1]);

    expect(removeSavedLocation).toHaveBeenCalledWith('id-2');
  });

  it('renders a GeoButton for each saved location', () => {
    mockedUseSavedLocationState.mockReturnValue({
      savedLocations: [makeLocation({ id: 'id-1' }), makeLocation({ id: 'id-2' })],
      removeSavedLocation: vi.fn(),
    } as never);

    render(<SavedLocations />);

    expect(screen.getAllByTestId('geo-button')).toHaveLength(2);
  });
});
