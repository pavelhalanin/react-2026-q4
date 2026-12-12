import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { CountryGeoRow } from './CountryGeoRow';

vi.mock('../../../../core/api/countries/getFormatedGeoText', () => ({
  getFormatedGeoText: vi.fn((lat: number, lon: number) => `${lat}, ${lon}`),
}));

vi.mock('../../../../core/api/countries/getMapHref', () => ({
  getMapHref: vi.fn((lat: number, lon: number) => `https://example.com/?lat=${lat}&lon=${lon}`),
}));

describe('CountryGeoRow', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders nothing when latitude is falsy', () => {
    const { container } = render(
      <CountryGeoRow title="Coordinates" latitude={undefined} longitude={10} />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('renders nothing when longitude is falsy', () => {
    const { container } = render(
      <CountryGeoRow title="Coordinates" latitude={10} longitude={undefined} />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('renders nothing when both coordinates are falsy', () => {
    const { container } = render(
      <CountryGeoRow title="Coordinates" latitude={undefined} longitude={undefined} />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('renders title, formatted text and link with map href', () => {
    render(
      <table>
        <tbody>
          <CountryGeoRow title="Coordinates" latitude={0} longitude={1} />
        </tbody>
      </table>,
    );

    expect(screen.getByText('Coordinates:')).toBeInTheDocument();

    const link = screen.getByRole('link');
    expect(link).toHaveTextContent('0, 1');
    expect(link).toHaveAttribute('href', 'https://example.com/?lat=0&lon=1');
  });

  it('calls getFormatedGeoText and getMapHref with the coordinates', async () => {
    const { getFormatedGeoText } =
      await import('../../../../core/api/countries/getFormatedGeoText');
    const { getMapHref } = await import('../../../../core/api/countries/getMapHref');

    render(
      <table>
        <tbody>
          <CountryGeoRow title="Coordinates" latitude={1} longitude={2} />
        </tbody>
      </table>,
    );

    expect(getFormatedGeoText).toHaveBeenCalledWith(1, 2);
    expect(getMapHref).toHaveBeenCalledWith(1, 2);
  });
});
