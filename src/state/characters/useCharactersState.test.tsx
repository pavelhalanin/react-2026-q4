import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { CharactersStateProvider, useCharactersState } from './useCharactersState';
import type { CharacterDto } from '../../core/api/characters/Character.dto';

const makeCharacter = (id: string): CharacterDto => ({
  id,
  name: `Character ${id}`,
  status: 'unknown',
  species: 'human',
  type: '',
  gender: 'unknown',
  origin: { name: 'unknown', dimension: null },
  location: { name: 'unknown' },
  image: '',
});

const CharactersElement = () => {
  const { characters, updateCharacters } = useCharactersState();

  return (
    <div>
      <div data-testid="count">{characters.length}</div>
      <div data-testid="names">{characters.map((c) => c.name).join(',')}</div>
      <button onClick={() => updateCharacters([makeCharacter('1'), makeCharacter('2')])}>
        update
      </button>
    </div>
  );
};

describe('CharactersStateProvider', () => {
  it('provides an empty characters array by default', () => {
    render(
      <CharactersStateProvider>
        <CharactersElement />
      </CharactersStateProvider>,
    );

    expect(screen.getByTestId('count')).toHaveTextContent('0');
    expect(screen.getByTestId('names')).toHaveTextContent('');
  });

  it('updates characters when updateCharacters is called', () => {
    render(
      <CharactersStateProvider>
        <CharactersElement />
      </CharactersStateProvider>,
    );

    act(() => {
      screen.getByRole('button', { name: 'update' }).click();
    });

    expect(screen.getByTestId('count')).toHaveTextContent('2');
    expect(screen.getByTestId('names')).toHaveTextContent('Character 1,Character 2');
  });

  it('replaces the previous characters array on update', () => {
    const ReplacementConsumer = () => {
      const { characters, updateCharacters } = useCharactersState();
      return (
        <div>
          <div data-testid="names">{characters.map((c) => c.name).join(',')}</div>
          <button onClick={() => updateCharacters([makeCharacter('10')])}>first</button>
          <button onClick={() => updateCharacters([makeCharacter('20')])}>second</button>
        </div>
      );
    };

    render(
      <CharactersStateProvider>
        <ReplacementConsumer />
      </CharactersStateProvider>,
    );

    act(() => {
      screen.getByRole('button', { name: 'first' }).click();
    });
    expect(screen.getByTestId('names')).toHaveTextContent('Character 10');

    act(() => {
      screen.getByRole('button', { name: 'second' }).click();
    });
    expect(screen.getByTestId('names')).toHaveTextContent('Character 20');
  });

  it('throws when useCharactersState is used outside CharactersStateProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<CharactersElement />)).toThrow(
      'useCharactersState must be used within CharactersStateProvider',
    );

    spy.mockRestore();
  });
});
