import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { CharacterStateProvider, useCharacterState } from './useCharacterState';

const TestConsumer = () => {
  const { character, patchCharacter } = useCharacterState();
  return (
    <div>
      <span data-testid="isLoading">{String(character.isLoading)}</span>
      <span data-testid="error">{character.error ?? 'null'}</span>
      <span data-testid="id">{character.id ?? 'undefined'}</span>
      <button
        data-testid="patch-loading"
        onClick={() => patchCharacter({ isLoading: true, id: 42 })}
      >
        patch loading
      </button>
      <button
        data-testid="patch-error"
        onClick={() => patchCharacter({ error: 'Test error', isLoading: false })}
      >
        patch error
      </button>
    </div>
  );
};

const renderWithProvider = (ui = <TestConsumer />) =>
  render(<CharacterStateProvider>{ui}</CharacterStateProvider>);

describe('useCharacterState', () => {
  it('throws when used outside CharacterStateProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<TestConsumer />)).toThrow(
      'useCharacterState must be used within CharacterStateProvider',
    );

    spy.mockRestore();
  });

  it('returns initial character state', () => {
    renderWithProvider();

    expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
    expect(screen.getByTestId('error')).toHaveTextContent('null');
    expect(screen.getByTestId('id')).toHaveTextContent('undefined');
  });

  it('patchCharacter updates state', () => {
    renderWithProvider();

    act(() => {
      screen.getByTestId('patch-loading').click();
    });

    expect(screen.getByTestId('isLoading')).toHaveTextContent('true');
    expect(screen.getByTestId('id')).toHaveTextContent('42');
  });

  it('patchCharacter merges partial updates without losing previous fields', () => {
    renderWithProvider();

    act(() => {
      screen.getByTestId('patch-loading').click();
    });
    act(() => {
      screen.getByTestId('patch-error').click();
    });

    expect(screen.getByTestId('id')).toHaveTextContent('42');
    expect(screen.getByTestId('error')).toHaveTextContent('Test error');
    expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
  });
});
