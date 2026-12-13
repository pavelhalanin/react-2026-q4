import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { CountryRow } from './CountryRow';

describe('CountryRow', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders nothing when value is undefined', () => {
    const { container } = render(<CountryRow title="Population" value={undefined} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders nothing when value is null', () => {
    const { container } = render(<CountryRow title="Population" value={null} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders nothing when value is an empty string', () => {
    const { container } = render(<CountryRow title="Population" value="" />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders nothing when value is 0', () => {
    const { container } = render(<CountryRow title="Population" value={0} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders nothing when value is false', () => {
    const { container } = render(<CountryRow title="Population" value={false} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders numbers as strings', () => {
    render(
      <table>
        <tbody>
          <CountryRow title="Population" value={1000} />
        </tbody>
      </table>,
    );

    expect(screen.getByText('Population:')).toBeInTheDocument();
    expect(screen.getByText('1000')).toBeInTheDocument();
  });

  it('appends postValue with a leading space', () => {
    render(
      <table>
        <tbody>
          <CountryRow title="Temperature" value={'0.00'} postValue="C" />
        </tbody>
      </table>,
    );

    expect(screen.getByText('0.00 C')).toBeInTheDocument();
  });
});
