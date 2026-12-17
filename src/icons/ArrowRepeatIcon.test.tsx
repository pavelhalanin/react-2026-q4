import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { ArrowRepeatIcon } from './ArrowRepeatIcon';

describe('ArrowRepeatIcon', () => {
  it('renders an svg element', () => {
    const { container } = render(<ArrowRepeatIcon />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
