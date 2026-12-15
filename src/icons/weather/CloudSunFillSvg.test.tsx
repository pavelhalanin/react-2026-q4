import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { CloudSunFillSvg } from './CloudSunFillSvg';

describe('CloudSunFillSvg', () => {
  it('renders an svg element', () => {
    const { container } = render(<CloudSunFillSvg />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
