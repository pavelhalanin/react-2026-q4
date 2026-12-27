import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { RootLayout } from '@/layout/root-layout/root-layout';
import { render } from '@testing-library/react';

export const mockRenderLayout = () =>
  render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<div data-testid="child" />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
