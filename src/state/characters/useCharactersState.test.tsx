import { describe, it, expect, vi } from 'vitest';
import { render, act } from '@testing-library/react';
import { useEffect } from 'react';
import { CharactersStateProvider, useCharactersState } from './useCharactersState';

const TestComponent = ({
  onRender,
}: {
  onRender: (value: ReturnType<typeof useCharactersState>) => void;
}) => {
  const value = useCharactersState();
  useEffect(() => {
    onRender(value);
  });
  return <div data-testid="consumer" />;
};

const NoProviderComponent = () => {
  useCharactersState();
  return null;
};

describe('CharactersStateProvider', () => {
  it('multiple patchCharacters calls accumulate', () => {
    let captured: ReturnType<typeof useCharactersState> | null = null;

    render(
      <CharactersStateProvider>
        <TestComponent onRender={(v) => (captured = v)} />
      </CharactersStateProvider>,
    );

    act(() => {
      captured!.patchCharacters({ isLoading: true, error: null });
    });
    act(() => {
      captured!.patchCharacters({ isLoading: false, error: 'oops' });
    });

    expect(captured!.characters.isLoading).toBe(false);
    expect(captured!.characters.error).toBe('oops');
  });

  it('throws when used outside CharactersStateProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<NoProviderComponent />)).toThrow(
      'useCharactersState must be used within CharactersStateProvider',
    );

    spy.mockRestore();
  });
});
