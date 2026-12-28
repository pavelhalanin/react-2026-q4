import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { StarSvg } from '@/icons/star-svg';

describe('StarSvg', () => {
  it('renders an svg element', () => {
    const { container } = render(<StarSvg />);

    expect(container.querySelector('svg')).toBeInTheDocument();
  });
});
