import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CharacterPageContent } from './CharacterPageContent';
import { useSearch } from '../../hook/useSearch/useSearch';

vi.mock('../../hook/useSearch/useSearch', () => ({
  useSearch: vi.fn(),
}));

vi.mock('../CharactersPagination/CharactersPagination', () => ({
  CharactersPagination: ({ lastPage }: { lastPage: number }) => (
    <div data-testid="pagination" data-last-page={lastPage} />
  ),
}));

vi.mock('../CharacterCards/CharacterCards', () => ({
  CharacterCards: () => <div data-testid="cards" />,
}));

const mockedUseSearch = vi.mocked(useSearch);

const setSearch = vi.fn();

const mockUseSearch = (search = '') => {
  mockedUseSearch.mockReturnValue({ search, setSearch });
};

const renderComponent = (initialEntries: string[] = ['/characters/1']) =>
  render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/characters/:page" element={<CharacterPageContent lastPage={5} />}>
          <Route path=":details" element={<div data-testid="outlet">Details</div>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );

describe('CharacterPageContent', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseSearch('');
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

  it('calls setSearch with entered value on form submit', () => {
    const { container } = renderComponent();

    const input = container.querySelector('input[name="search"]') as HTMLInputElement;
    const form = container.querySelector('form') as HTMLFormElement;

    fireEvent.change(input, { target: { value: 'rick' } });
    fireEvent.submit(form);

    expect(setSearch).toHaveBeenCalledTimes(1);
    expect(setSearch).toHaveBeenCalledWith('rick');
  });

  it('calls setSearch with empty string when input is empty', () => {
    const { container } = renderComponent();

    const form = container.querySelector('form') as HTMLFormElement;
    fireEvent.submit(form);

    expect(setSearch).toHaveBeenCalledWith('');
  });

  it('calls setSearch with empty string when search field is missing', () => {
    const { container } = renderComponent();

    const form = container.querySelector('form') as HTMLFormElement;
    form.querySelector('input[name="search"]')?.remove();

    fireEvent.submit(form);

    expect(setSearch).toHaveBeenCalledWith('');
  });

  it('prevents default form submission', () => {
    const { container } = renderComponent();

    const form = container.querySelector('form') as HTMLFormElement;
    const event = new Event('submit', { bubbles: true, cancelable: true });
    form.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
  });
});
