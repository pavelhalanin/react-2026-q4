import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';

import { InfoAlert } from '@/components/alert/info-alert/info-alert';

describe('InfoAlert', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders its children', () => {
    render(<InfoAlert>Something went wrong</InfoAlert>);

    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });

  it('renders complex children', () => {
    render(
      <InfoAlert>
        <span>First</span>
        <strong>Second</strong>
      </InfoAlert>,
    );

    expect(screen.getByText('First')).toBeInTheDocument();
    expect(screen.getByText('Second')).toBeInTheDocument();
  });

  it('renders nothing', () => {
    const { container } = render(<InfoAlert>{null}</InfoAlert>);

    const alert = container.firstChild as HTMLElement;
    expect(alert).toBeInTheDocument();
    expect(alert).toBeEmptyDOMElement();
  });
});
