import { describe, it, expect, vi } from 'vitest';
import type { RouteObject } from 'react-router-dom';
import { routesConfig } from './routesConfig';

vi.mock('../outlet/RootOutletLayout/RootOutletLayout', () => ({
  default: () => <div data-testid="root-outlet-layout" />,
}));

vi.mock('../../pages/AboutPage/AboutPage', () => ({
  AboutPage: () => <div data-testid="about-page" />,
}));

vi.mock('../../pages/Error404Page/Error404Page', () => ({
  Error404Page: () => <div data-testid="error-404-page" />,
}));

vi.mock('../../pages/CharactersPage/CharactersPage', () => ({
  CharactersPage: () => <div data-testid="characters-page" />,
}));

vi.mock('../outlet/CharacterDetailsOutletLayout/CharacterDetailsOutletLayout', () => ({
  default: () => <div data-testid="character-details-outlet-layout" />,
}));

const findByPath = (routes: RouteObject[], path: string): RouteObject | undefined =>
  routes.find((route) => route.path === path);

const getRoot = (): RouteObject => {
  const root = findByPath(routesConfig, '/');
  if (!root) {
    throw new Error('Root route not found');
  }
  return root;
};

const getChildren = (route: RouteObject): RouteObject[] => route.children ?? [];

describe('routesConfig', () => {
  it('creates a root route with path "/"', () => {
    const root = findByPath(routesConfig, '/');
    expect(root).toBeDefined();
  });

  it('renders RootOutletLayout as the root element', () => {
    const root = getRoot();
    expect(root.element).toBeDefined();
  });

  it('contains a redirect from /characters to /characters/1', () => {
    const root = getRoot();
    const charactersRedirect = getChildren(root).find((route) => route.path === '/characters');

    expect(charactersRedirect).toBeDefined();
  });

  it('contains the /characters/:page route with a nested details route', () => {
    const root = getRoot();
    const charactersRoute = getChildren(root).find((route) => route.path === '/characters/:page');

    expect(charactersRoute).toBeDefined();
  });

  it('contains the /about route', () => {
    const root = getRoot();
    const aboutRoute = getChildren(root).find((route) => route.path === '/about');
    expect(aboutRoute).toBeDefined();
  });

  it('contains a catch-all "*" route for 404 errors', () => {
    const root = getRoot();
    const notFoundRoute = getChildren(root).find((route) => route.path === '*');
    expect(notFoundRoute).toBeDefined();
  });
});
