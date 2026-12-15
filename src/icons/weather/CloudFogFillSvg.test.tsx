import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { CloudFogFillSvg } from './CloudFogFillSvg';

describe('CloudFogFillSvg', () => {
  it('renders an svg element', () => {
    const { container } = render(<CloudFogFillSvg />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
