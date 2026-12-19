import type { ReactNode } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from '../router/router';

export default function AppRouterProvider(): ReactNode {
  return <RouterProvider router={router} />;
}
