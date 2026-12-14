import { describe, it, expect } from 'vitest';
import { render, screen, type RenderResult } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { UnitStateProvider } from '../../state/unit/useUnitState';
import { UnitSelect } from './UnitSelect';

const wrapper = ({ children }: { children: ReactNode }): ReactNode => (
  <UnitStateProvider>{children}</UnitStateProvider>
);

const renderUnitSelect = (): RenderResult => render(<UnitSelect />, { wrapper });

describe('UnitSelect', () => {
  it('returns to "metric" after switching to "imperial"', async () => {
    const user = userEvent.setup();
    renderUnitSelect();

    const select = screen.getByRole('combobox');

    await user.selectOptions(select, 'imperial');
    expect(select).toHaveValue('imperial');

    await user.selectOptions(select, 'metric');
    expect(select).toHaveValue('metric');
    expect(screen.getByText(/Selected unit:/u)).toHaveTextContent('Selected unit: metric');
  });
});
