import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CharacterPageContent } from './CharacterPageContent';
import { useSetFirstPage } from '../../hook/useSetFirstPage/useSetFirstPage';

vi.mock('../../hook/useSetFirstPage/useSetFirstPage', () => ({
  useSetFirstPage: vi.fn(),
}));

vi.mock('../CharactersPagination/CharactersPagination', () => ({
  CharactersPagination: ({ lastPage }: { lastPage: number }) => (
    <div data-testid="pagination" data-last-page={lastPage} />
  ),
}));

vi.mock('../CharacterCards/CharacterCards', () => ({
  CharacterCards: () => <div data-testid="cards" />,
}));

const mockedUseSetFirstPage = vi.mocked(useSetFirstPage);

const setFirstPage = vi.fn();
const setSearch = vi.fn();

const renderComponent = (initialEntries: string[] = ['/characters/1']) =>
  render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route
          path="/characters/:page"
          element={<CharacterPageContent lastPage={5} setSearch={setSearch} />}
        >
          <Route path=":details" element={<div data-testid="outlet">Details</div>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );

describe('CharacterPageContent', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedUseSetFirstPage.mockReturnValue({ setFirstPage });
  });

  it('renders pagination with lastPage prop', () => {
    renderComponent();

    expect(screen.getByTestId('pagination')).toHaveAttribute('data-last-page', '5');
  });

  it('renders CharacterCards', () => {
    renderComponent();

    expect(screen.getByTestId('cards')).toBeInTheDocument();
  });

  it('renders Outlet content', () => {
    renderComponent(['/characters/1/42']);

    expect(screen.getByTestId('outlet')).toHaveTextContent('Details');
  });

  it('marks cards and details blocks as open when details param is present', () => {
    const { container } = renderComponent(['/characters/1/42']);

    expect(container.querySelectorAll('[data-open]')).toHaveLength(2);
  });

  it('does not mark blocks as open when details param is absent', () => {
    const { container } = renderComponent(['/characters/1']);

    expect(container.querySelectorAll('[data-open]')).toHaveLength(0);
  });

  it('calls setSearch and setFirstPage on form submit with entered value', () => {
    const { container } = renderComponent();

    const input = container.querySelector('input[name="search"]') as HTMLInputElement;
    const form = container.querySelector('form') as HTMLFormElement;

    fireEvent.change(input, { target: { value: 'rick' } });
    fireEvent.submit(form);

    expect(setSearch).toHaveBeenCalledTimes(1);
    expect(setSearch).toHaveBeenCalledWith('rick');
    expect(setFirstPage).toHaveBeenCalledTimes(1);
  });

  it('calls setSearch with empty string when input is empty', () => {
    const { container } = renderComponent();

    const form = container.querySelector('form') as HTMLFormElement;
    fireEvent.submit(form);

    expect(setSearch).toHaveBeenCalledWith('');
    expect(setFirstPage).toHaveBeenCalledTimes(1);
  });

  it('calls setFirstPage after setSearch', () => {
    const { container } = renderComponent();
    const order: string[] = [];

    setSearch.mockImplementation(() => order.push('setSearch'));
    setFirstPage.mockImplementation(() => order.push('setFirstPage'));

    const input = container.querySelector('input[name="search"]') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'morty' } });
    fireEvent.submit(container.querySelector('form') as HTMLFormElement);

    expect(order).toEqual(['setSearch', 'setFirstPage']);
  });

  it('does not navigate away on submit (preventDefault)', () => {
    renderComponent();
    const before = window.location.pathname;

    const form = document.querySelector('form') as HTMLFormElement;
    fireEvent.submit(form);

    expect(window.location.pathname).toBe(before);
  });

  it('calls setSearch with empty string when search field is missing', () => {
    const { container } = renderComponent();

    const form = container.querySelector('form') as HTMLFormElement;

    form.querySelector('input[name="search"]')?.remove();

    fireEvent.submit(form);

    expect(setSearch).toHaveBeenCalledWith('');
  });
});
