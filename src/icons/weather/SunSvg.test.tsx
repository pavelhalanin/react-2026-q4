import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { SunSvg } from './SunSvg';

describe('SunSvg', () => {
  it('renders an svg element', () => {
    const { container } = render(<SunSvg />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
