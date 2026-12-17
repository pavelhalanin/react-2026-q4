import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SaveLocationButton } from './SaveLocationButton';
import { useSavedLocationState } from '../../../../../state/savedLocation/savedLocation';
import type { CountryDto } from '../../../../../core/api/countries/countries.dto';
import type { TemperatureDto } from '../../../../../core/api/temperatures/temperature.dto';
import type { ReactNode } from 'react';

vi.mock('../../../../../state/savedLocation/savedLocation', () => ({
  useSavedLocationState: vi.fn(),
}));

vi.mock('../../../../../icons/FloppyFillIcon', () => ({
  FloppyFillIcon: (): ReactNode => <span data-testid="floppy-icon" />,
}));

const mockedUseSavedLocationState = vi.mocked(useSavedLocationState);

describe('SaveLocationButton', () => {
  const mockAddSavedLocation = vi.fn();
  const mockRemoveSavedLocation = vi.fn();

  const temperatureData = {
    temperature: 0,
    city: 'Test City',
  } as unknown as TemperatureDto;

  const countryData = {
    code: 'XX',
    name: 'Test Country',
  } as unknown as CountryDto;

  beforeEach(() => {
    vi.clearAllMocks();
    mockedUseSavedLocationState.mockReturnValue({
      addSavedLocation: mockAddSavedLocation,
      savedLocations: [],
      refetch: vi.fn(),
      removeSavedLocation: mockRemoveSavedLocation,
    });
  });

  it('renders a button with the "Save location" label', () => {
    render(<SaveLocationButton temperatureData={temperatureData} countryData={countryData} />);

    const button = screen.getByRole('button', { name: /save location/iu });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass('btn', 'btn-sm', 'btn-success');
  });

  it('renders the floppy icon inside the button', () => {
    render(<SaveLocationButton temperatureData={temperatureData} countryData={countryData} />);

    expect(screen.getByTestId('floppy-icon')).toBeInTheDocument();
  });

  it('calls addSavedLocation with the provided data on click', () => {
    render(<SaveLocationButton temperatureData={temperatureData} countryData={countryData} />);

    const button = screen.getByRole('button', { name: /save location/iu });
    fireEvent.click(button);

    expect(mockAddSavedLocation).toHaveBeenCalledTimes(1);
    expect(mockAddSavedLocation).toHaveBeenCalledWith(temperatureData, countryData);
  });

  it('does not call addSavedLocation before click', () => {
    render(<SaveLocationButton temperatureData={temperatureData} countryData={countryData} />);

    expect(mockAddSavedLocation).not.toHaveBeenCalled();
  });

  it('does not call removeSavedLocation on click', () => {
    render(<SaveLocationButton temperatureData={temperatureData} countryData={countryData} />);

    fireEvent.click(screen.getByRole('button', { name: /save location/iu }));

    expect(mockRemoveSavedLocation).not.toHaveBeenCalled();
  });
});
