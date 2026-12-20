import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from './App';

vi.mock('./state/characters/useCharactersState', () => ({
  CharactersStateProvider: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="characters-state-provider">{children}</div>
  ),
}));

vi.mock('./route/outlet/RootOutletLayout/RootOutletLayout', async () => {
  const { Outlet } = await import('react-router-dom');
  return {
    default: () => (
      <div data-testid="root-layout">
        <Outlet />
      </div>
    ),
  };
});

vi.mock('./pages/CharactersPage/CharactersPage', async () => {
  const { Outlet } = await import('react-router-dom');
  return {
    CharactersPage: () => (
      <div data-testid="characters-page">
        <Outlet />
      </div>
    ),
  };
});

vi.mock('./route/outlet/CharacterDetailsOutletLayout/CharacterDetailsOutletLayout', () => ({
  default: () => <div data-testid="character-details-layout" />,
}));

vi.mock('./pages/AboutPage/AboutPage', () => ({
  AboutPage: () => <div data-testid="about-page" />,
}));

vi.mock('./pages/Error404Page/Error404Page', () => ({
  Error404Page: () => <div data-testid="error-404-page" />,
}));

const renderAppAt = (hash: string) => {
  window.location.hash = hash;
  return render(<App />);
};

describe('App', () => {
  beforeEach(() => {
    window.location.hash = '#/';
  });

  afterEach(() => {
    window.location.hash = '';
  });

  it('renders CharactersStateProvider wrapper', () => {
    renderAppAt('#/');

    expect(screen.getByTestId('characters-state-provider')).toBeInTheDocument();
  });

  it('redirects from "/" to "/characters/1"', () => {
    renderAppAt('#/');

    expect(screen.getByTestId('characters-page')).toBeInTheDocument();
  });

  it('redirects from "/characters" to "/characters/1"', () => {
    renderAppAt('#/characters');

    expect(screen.getByTestId('characters-page')).toBeInTheDocument();
  });

  it('renders CharactersPage on "/characters/:page" route', () => {
    renderAppAt('#/characters/3');

    expect(screen.getByTestId('characters-page')).toBeInTheDocument();
  });

  it('renders CharacterDetailsOutletLayout on "/characters/:page/:details" route', () => {
    renderAppAt('#/characters/3/4');

    expect(screen.getByTestId('character-details-layout')).toBeInTheDocument();
  });

  it('renders AboutPage on "/about" route', () => {
    renderAppAt('#/about');

    expect(screen.getByTestId('about-page')).toBeInTheDocument();
  });

  it('renders Error404Page on unknown route', () => {
    renderAppAt('#/404');

    expect(screen.getByTestId('error-404-page')).toBeInTheDocument();
  });
});
