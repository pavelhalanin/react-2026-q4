import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { GeoButton } from './GeoButton';

vi.mock('../../../../core/api/countries/getFormatedGeoText', () => ({
  getFormatedGeoText: vi.fn((lat: number, lon: number) => `${lat}, ${lon}`),
}));

vi.mock('../../../../core/api/countries/getMapHref', () => ({
  getMapHref: vi.fn((lat: number, lon: number) => `https://example.com/?lat=${lat}&lon=${lon}`),
}));

describe('GeoButton', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders nothing when latitude is falsy', () => {
    const { container } = render(<GeoButton latitude={undefined} longitude={10} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders nothing when longitude is falsy', () => {
    const { container } = render(<GeoButton latitude={10} longitude={undefined} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders nothing when both coordinates are falsy', () => {
    const { container } = render(<GeoButton latitude={undefined} longitude={undefined} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders title, formatted text and link with map href', () => {
    render(<GeoButton latitude={0} longitude={1} />);

    const link = screen.getByRole('link');
    expect(link).toHaveTextContent('0, 1');
    expect(link).toHaveAttribute('href', 'https://example.com/?lat=0&lon=1');
  });

  it('calls getFormatedGeoText and getMapHref with the coordinates', async () => {
    const { getFormatedGeoText } =
      await import('../../../../core/api/countries/getFormatedGeoText');
    const { getMapHref } = await import('../../../../core/api/countries/getMapHref');

    render(<GeoButton latitude={1} longitude={2} />);

    expect(getFormatedGeoText).toHaveBeenCalledWith(1, 2);
    expect(getMapHref).toHaveBeenCalledWith(1, 2);
  });
});
