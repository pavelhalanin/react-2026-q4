import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { BinocularsFillIcon } from './BinocularsFillIcon';

describe('BinocularsFillIcon', () => {
  it('renders an svg element', () => {
    const { container } = render(<BinocularsFillIcon />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
