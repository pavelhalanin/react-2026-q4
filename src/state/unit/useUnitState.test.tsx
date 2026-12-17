import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { UnitStateProvider, useUnitState } from './useUnitState';
import { act, type ReactNode } from 'react';

const wrapper = ({ children }: { children: ReactNode }): ReactNode => (
  <UnitStateProvider>{children}</UnitStateProvider>
);

describe('useUnitState', () => {
  it('throws when used outside of UnitStateProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => renderHook(() => useUnitState())).toThrow(
      'useUnitState must be used within UnitStateProvider',
    );

    spy.mockRestore();
  });

  it('shares state between multiple consumers', () => {
    const { result } = renderHook(() => ({ first: useUnitState(), second: useUnitState() }), {
      wrapper,
    });

    expect(result.current.first.unitState).toBe('metric');

    act(() => {
      result.current.first.setUnitState('imperial');
    });

    expect(result.current.second.unitState).toBe('imperial');
  });
});
