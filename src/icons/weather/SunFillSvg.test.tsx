import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { SunFillSvg } from './SunFillSvg';

describe('SunFillSvg', () => {
  it('renders an svg element', () => {
    const { container } = render(<SunFillSvg />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
