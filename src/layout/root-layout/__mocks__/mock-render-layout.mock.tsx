import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

import { RootLayout } from '@/layout/root-layout/root-layout';

interface MockRenderLayoutOptions {
  initialEntries?: string[];
}

export const mockRenderLayout = ({ initialEntries = ['/'] }: MockRenderLayoutOptions = {}) =>
  render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<div data-testid="child" />} />
          <Route path="products" element={<div data-testid="child" />} />
          <Route path="products/:id" element={<div data-testid="child" />} />
          <Route path="*" element={<div data-testid="child" />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
