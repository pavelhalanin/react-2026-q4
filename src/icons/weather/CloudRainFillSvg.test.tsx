import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { CloudRainFillSvg } from './CloudRainFillSvg';

describe('CloudRainFillSvg', () => {
  it('renders an svg element', () => {
    const { container } = render(<CloudRainFillSvg />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
