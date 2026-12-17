import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { CloudLightingFillSvg } from './CloudLightingFillSvg';

describe('CloudLightingFillSvg', () => {
  it('renders an svg element', () => {
    const { container } = render(<CloudLightingFillSvg />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
