import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';

import { DangerAlert } from '@/components/alert/danger-alert/danger-alert';

describe('DangerAlert', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders its children', () => {
    render(<DangerAlert>Something went wrong</DangerAlert>);

    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });

  it('renders complex children', () => {
    render(
      <DangerAlert>
        <span>First</span>
        <strong>Second</strong>
      </DangerAlert>,
    );

    expect(screen.getByText('First')).toBeInTheDocument();
    expect(screen.getByText('Second')).toBeInTheDocument();
  });

  it('renders nothing', () => {
    const { container } = render(<DangerAlert>{null}</DangerAlert>);

    const alert = container.firstChild as HTMLElement;
    expect(alert).toBeInTheDocument();
    expect(alert).toBeEmptyDOMElement();
  });
});
