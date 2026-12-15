import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { CloudDrizzleFillSvg } from './CloudDrizzleFillSvg';

describe('CloudDrizzleFillSvg', () => {
  it('renders an svg element', () => {
    const { container } = render(<CloudDrizzleFillSvg />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
