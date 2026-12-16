import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { RadioactiveIcon } from './RadioactiveIcon';

describe('RadioactiveIcon', () => {
  it('renders an svg element', () => {
    const { container } = render(<RadioactiveIcon />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
