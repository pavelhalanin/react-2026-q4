import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { FloppyFillIcon } from './FloppyFillIcon';

describe('FloppyFillIcon', () => {
  it('renders an svg element', () => {
    const { container } = render(<FloppyFillIcon />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
