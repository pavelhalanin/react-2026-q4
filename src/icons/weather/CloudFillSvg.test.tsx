import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { CloudFillSvg } from './CloudFillSvg';

describe('CloudFillSvg', () => {
  it('renders an svg element', () => {
    const { container } = render(<CloudFillSvg />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
