import type { ReactNode } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from '../router/router';
import { CharactersStateProvider } from '../../state/characters/useCharactersState';

export default function AppRouterProvider(): ReactNode {
  return (
    <CharactersStateProvider>
      <RouterProvider router={router} />
    </CharactersStateProvider>
  );
}
