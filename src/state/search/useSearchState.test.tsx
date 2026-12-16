import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { SearchStateProvider, useSearchState } from './useSearchState';
import { useLocalStorage } from '../../hook/useLocalStorage/useLocalStorage';
import type { ReactNode } from 'react';

vi.mock('../../hook/useLocalStorage/useLocalStorage', () => ({
  useLocalStorage: vi.fn(),
}));

const mockedUseLocalStorage = vi.mocked(useLocalStorage);

const TestComponent = (): ReactNode => {
  const { searchState, updateSearchState } = useSearchState();
  return (
    <div>
      <span data-testid="search-state">{searchState}</span>
      <button onClick={() => updateSearchState('new search')}>Update</button>
    </div>
  );
};

const ComponentWithoutProvider = (): null => {
  useSearchState();
  return null;
};

describe('SearchStateProvider', () => {
  let storage: Record<string, unknown>;
  let setItem: ReturnType<typeof vi.fn<(value: unknown) => void>>;
  let getItem: ReturnType<typeof vi.fn<() => unknown>>;
  let removeItem: ReturnType<typeof vi.fn<() => void>>;

  beforeEach(() => {
    storage = {};

    setItem = vi.fn((value: unknown) => {
      storage['search'] = value;
    });

    getItem = vi.fn((): unknown => {
      return 'search' in storage ? storage['search'] : null;
    });

    removeItem = vi.fn(() => {
      delete storage['search'];
    });

    mockedUseLocalStorage.mockReturnValue({ setItem, getItem, removeItem });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should update state and localStorage via updateSearchState', () => {
    render(
      <SearchStateProvider>
        <TestComponent />
      </SearchStateProvider>,
    );

    act(() => {
      screen.getByText('Update').click();
    });

    expect(screen.getByTestId('search-state').textContent).toBe('new search');
    expect(setItem).toHaveBeenCalledWith('new search');
    expect(storage['search']).toBe('new search');
  });
});

describe('useSearchState', () => {
  beforeEach(() => {
    mockedUseLocalStorage.mockReturnValue({
      setItem: vi.fn(),
      getItem: vi.fn(() => null),
      removeItem: vi.fn(),
    });
  });

  it('should throw an error outside SearchStateProvider', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<ComponentWithoutProvider />)).toThrow(
      'useSearchState must be used within SearchStateProvider',
    );

    consoleErrorSpy.mockRestore();
  });
});
