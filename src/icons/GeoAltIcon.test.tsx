import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { GeoAltIcon } from './GeoAltIcon';

describe('GeoAltIcon', () => {
  it('renders an svg element', () => {
    const { container } = render(<GeoAltIcon />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
