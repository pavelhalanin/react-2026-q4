import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import CharacterDetailsOutletLayout from './CharacterDetailsOutletLayout';
import { useCharacterState } from '../../../state/character/useCharacterState';
import { fetchCharacter } from '../../../core/api/character/fetchCharacter';
import type { fetchCharacterDto } from '../../../core/api/character/fetchCharacter.dto';

vi.mock('../../../state/character/useCharacterState', () => ({
  useCharacterState: vi.fn(),
}));

vi.mock('../../../core/api/character/fetchCharacter', () => ({
  fetchCharacter: vi.fn(),
}));

vi.mock('../../../components/OneCharacterData/OneCharacterData', () => ({
  OneCharacterData: () => <div data-testid="one-character-data" />,
}));

const mockedUseCharacterState = vi.mocked(useCharacterState);
const mockedFetchCharacter = vi.mocked(fetchCharacter);

const patchCharacter = vi.fn();

const createResponse = (): fetchCharacterDto =>
  ({
    data: { character: { id: '1', name: 'test-name' } },
  }) as fetchCharacterDto;

const renderComponent = () =>
  render(
    <MemoryRouter initialEntries={['/characters/1/42']}>
      <Routes>
        <Route path="/characters/:page/:details" element={<CharacterDetailsOutletLayout />} />
      </Routes>
    </MemoryRouter>,
  );

describe('CharacterDetailsOutletLayout', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedUseCharacterState.mockReturnValue({ patchCharacter } as never);
    mockedFetchCharacter.mockResolvedValue(createResponse());
  });

  it('renders OneCharacterData', () => {
    renderComponent();

    expect(screen.getByTestId('one-character-data')).toBeInTheDocument();
  });

  it('calls fetchCharacter with id from details', async () => {
    renderComponent();

    await waitFor(() => expect(mockedFetchCharacter).toHaveBeenCalled());

    const [id, signal] = mockedFetchCharacter.mock.calls[0];
    expect(id).toBe(42);
    expect(signal).toBeInstanceOf(AbortSignal);
  });

  it('patches data on successful fetch', async () => {
    const response = createResponse();
    mockedFetchCharacter.mockResolvedValue(response);

    renderComponent();

    await waitFor(() =>
      expect(patchCharacter).toHaveBeenCalledWith({
        error: null,
        isLoading: false,
        id: 42,
        data: response,
      }),
    );
  });

  it('patches error on failed fetch', async () => {
    mockedFetchCharacter.mockRejectedValue(new Error('test fetch error'));

    renderComponent();

    await waitFor(() =>
      expect(patchCharacter).toHaveBeenCalledWith(
        expect.objectContaining({
          error: 'Error: test fetch error',
          isLoading: false,
          id: 42,
        }),
      ),
    );
  });

  it('does not patch error on AbortError', async () => {
    mockedFetchCharacter.mockRejectedValue(new DOMException('Aborted', 'AbortError'));

    renderComponent();

    await waitFor(() => expect(mockedFetchCharacter).toHaveBeenCalled());

    const callsWithError = patchCharacter.mock.calls.filter(
      ([patch]) => patch && 'error' in patch && patch.error !== null,
    );
    expect(callsWithError).toHaveLength(0);
  });
});
