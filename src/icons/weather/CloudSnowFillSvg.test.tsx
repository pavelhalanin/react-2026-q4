import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { CloudSnowFillSvg } from './CloudSnowFillSvg';

describe('CloudSnowFillSvg', () => {
  it('renders an svg element', () => {
    const { container } = render(<CloudSnowFillSvg />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
