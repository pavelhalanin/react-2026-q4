import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { CloudRainHeavyFillSvg } from './CloudRainHeavyFillSvg';

describe('CloudRainHeavyFillSvg', () => {
  it('renders an svg element', () => {
    const { container } = render(<CloudRainHeavyFillSvg />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
