import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { TemperatureResult } from './TemperatureResult';
import { useTemperatureState } from '../../../state/temperature/TemperatureState';
import type { TemperatureDto } from '../../../core/api/temperatures/temperature.dto';
import type { CountryDto } from '../../../core/api/countries/countries.dto';
import type { ReactNode } from 'react';
import { type InfoAlertDto } from '../../Alert/InfoAlert/InfoAlert';
import type { DangerAlertDto } from '../../Alert/DangerAlert/DangerAlert';

vi.mock('../../../state/temperature/TemperatureState', () => ({
  useTemperatureState: vi.fn(),
}));

vi.mock('../../Alert/DangerAlert/DangerAlert', () => ({
  DangerAlert: ({ children }: DangerAlertDto): ReactNode => (
    <div data-testid="danger-alert">{children}</div>
  ),
}));

vi.mock('../../Alert/InfoAlert/InfoAlert', () => ({
  InfoAlert: ({ children }: InfoAlertDto): ReactNode => (
    <div data-testid="info-alert">{children}</div>
  ),
}));

vi.mock('./TemperatureCard/TemperatureCard', () => ({
  TemperatureCard: (): ReactNode => <div data-testid="temperature-card" />,
}));

const mockedUseTemperatureState = vi.mocked(useTemperatureState);

const country = {} as unknown as CountryDto;
const data = {} as unknown as TemperatureDto;

const mockState = (next: {
  error?: string | null;
  isLoading?: boolean;
  data?: TemperatureDto | null;
  selectedCountry?: CountryDto | null;
}): void => {
  mockedUseTemperatureState.mockReturnValue({
    temperetureState: {
      error: next.error ?? null,
      isLoading: next.isLoading ?? false,
      data: next.data ?? null,
      selectedCountry: next.selectedCountry ?? null,
    },
    patchTemperatureState: vi.fn(),
  });
};

describe('TemperatureResult', () => {
  beforeEach(() => {
    mockedUseTemperatureState.mockReset();
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('renders DangerAlert with error message when error is set', () => {
    mockState({ error: 'HTTP 500' });
    render(<TemperatureResult />);

    const alert = screen.getByTestId('danger-alert');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveTextContent('HTTP 500');
  });

  it('renders loading InfoAlert when isLoading is true', () => {
    mockState({ isLoading: true });
    render(<TemperatureResult />);

    const alert = screen.getByTestId('info-alert');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveTextContent('Loading...');
  });

  it('renders nothing when selectedCountry is null', () => {
    mockState({ data, selectedCountry: null });
    const { container } = render(<TemperatureResult />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders TemperatureCard when data and selectedCountry are present', () => {
    mockState({ data, selectedCountry: country });
    render(<TemperatureResult />);

    expect(screen.getByTestId('temperature-card')).toBeInTheDocument();
  });

  it('renders nothing when data is null', () => {
    mockState({ data: null, selectedCountry: country });
    const { container } = render(<TemperatureResult />);

    expect(container).toBeEmptyDOMElement();
  });
});
