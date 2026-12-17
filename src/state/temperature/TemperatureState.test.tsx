import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useTemperatureState } from './TemperatureState';

describe('useTemperatureState', () => {
  it('throws when used outside of TemperatureStateProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => renderHook(() => useTemperatureState())).toThrow(
      'useTemperatureState must be used within TemperatureStateProvider',
    );

    spy.mockRestore();
  });
});
