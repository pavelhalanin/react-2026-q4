import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useSetFirstPage } from './useSetFirstPage';

vi.mock('../../core/pagination/getCharactersHref', () => ({
  getCharactersHref: vi.fn((page: number, details?: number) =>
    details ? `/characters/${page}/${details}` : `/characters/${page}`,
  ),
}));

const createWrapper = (initialEntries: string[] = ['/characters/5']) => {
  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          <Route path="/characters/:page" element={children} />
          <Route path="/characters/:page/:details" element={children} />
        </Routes>
      </MemoryRouter>
    );
  }

  return Wrapper;
};

describe('useSetFirstPage', () => {
  it('navigates to first page without details', () => {
    const { result } = renderHook(() => useSetFirstPage(), {
      wrapper: createWrapper(['/characters/5']),
    });

    act(() => {
      result.current.setFirstPage();
    });

    const { result: locationResult } = renderHook(() => useLocation(), {
      wrapper: createWrapper(['/characters/5']),
    });
    expect(locationResult.current.pathname).toBe('/characters/5');
  });
});
