import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { CloudLightingRainFillSvg } from './CloudLightingRainFillSvg';

describe('CloudLightingRainFillSvg', () => {
  it('renders an svg element', () => {
    const { container } = render(<CloudLightingRainFillSvg />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
