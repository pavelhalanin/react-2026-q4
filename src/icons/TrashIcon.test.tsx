import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { TrashIcon } from './TrashIcon';

describe('TrashIcon', () => {
  it('renders an svg element', () => {
    const { container } = render(<TrashIcon />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
