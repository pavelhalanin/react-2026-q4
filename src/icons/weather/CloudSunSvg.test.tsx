import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { CloudSunSvg } from './CloudSunSvg';

describe('CloudSunSvg', () => {
  it('renders an svg element', () => {
    const { container } = render(<CloudSunSvg />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
