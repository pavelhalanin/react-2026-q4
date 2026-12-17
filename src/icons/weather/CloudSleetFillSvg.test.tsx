import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { CloudSleetFillSvg } from './CloudSleetFillSvg';

describe('CloudSleetFillSvg', () => {
  it('renders an svg element', () => {
    const { container } = render(<CloudSleetFillSvg />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
