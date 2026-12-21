import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { OneCharacterData } from './OneCharacterData';
import { useCharacterState } from '../../state/character/useCharacterState';
import type { CharacterDto } from '../../core/api/characters/Character.dto';
import type { ReactNode } from 'react';

vi.mock('../../state/character/useCharacterState', () => ({
  useCharacterState: vi.fn(),
}));

vi.mock('../Alert/DangerAlert/DangerAlert', () => ({
  DangerAlert: ({ children }: { children: ReactNode }) => (
    <div data-testid="danger-alert">{children}</div>
  ),
}));

vi.mock('../Alert/InfoAlert/InfoAlert', () => ({
  InfoAlert: ({ children }: { children: ReactNode }) => (
    <div data-testid="info-alert">{children}</div>
  ),
}));

vi.mock('../CharactersPagination/CharacterCloseDetailsButton/CharacterCloseDetailsButton', () => ({
  CharacterCloseDetailsButton: () => <div data-testid="close-button" />,
}));

vi.mock('./RowOneCharacter/RowOneCharacter', () => ({
  RowOneCharacter: ({ name, value }: { name: string; value?: string | number | null }) => (
    <tr data-testid="row" data-name={name} data-value={value ?? ''}>
      <td>{name}</td>
      <td>{value}</td>
    </tr>
  ),
}));

const mockedUseCharacterState = vi.mocked(useCharacterState);

const createCharacter = (overrides: Partial<CharacterDto> = {}): CharacterDto => ({
  id: 'test-id',
  name: 'test-name',
  status: 'test-status',
  species: 'test-species',
  type: 'test-type',
  gender: 'test-gender',
  origin: { name: 'test-origin', dimension: null },
  location: { name: 'test-location' },
  image: 'https://example.com/test.jpg',
  ...overrides,
});

const createCharacterState = (overrides: Record<string, unknown> = {}) => ({
  character: {
    id: null as string | null,
    error: null as string | null,
    isLoading: false,
    data: {
      data: {
        character: createCharacter(),
      },
    },
    ...overrides,
  },
});

const renderComponent = () => render(<OneCharacterData />);

describe('OneCharacterData', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders danger alert when error is present', () => {
    mockedUseCharacterState.mockReturnValue(createCharacterState({ error: 'Test error' }) as never);

    renderComponent();

    const alert = screen.getByTestId('danger-alert');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveTextContent('Test error');
  });

  it('renders loading alert with character id when isLoading is true', () => {
    mockedUseCharacterState.mockReturnValue(
      createCharacterState({ isLoading: true, id: '42' }) as never,
    );

    renderComponent();

    const alert = screen.getByTestId('info-alert');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveTextContent('Loading 42');
  });

  it('renders "Not data" alert when character data is missing', () => {
    mockedUseCharacterState.mockReturnValue(
      createCharacterState({
        data: { data: { character: null } },
      }) as never,
    );

    renderComponent();

    const alert = screen.getByTestId('info-alert');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveTextContent('Not data');
  });

  it('renders close button, image and table on success', () => {
    mockedUseCharacterState.mockReturnValue(createCharacterState() as never);

    renderComponent();

    expect(screen.getByTestId('close-button')).toBeInTheDocument();

    const img = document.querySelector('img') as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', 'https://example.com/test.jpg');
  });

  it('passes character fields to RowOneCharacter', () => {
    mockedUseCharacterState.mockReturnValue(createCharacterState() as never);

    renderComponent();

    const rows = screen.getAllByTestId('row');
    const rowData = Object.fromEntries(rows.map((row) => [row.dataset.name, row.dataset.value]));

    expect(rowData).toEqual({
      id: 'test-id',
      Name: 'test-name',
      Gender: 'test-gender',
      Status: 'test-status',
      Location: 'test-location',
      Type: 'test-type',
    });
  });
});
