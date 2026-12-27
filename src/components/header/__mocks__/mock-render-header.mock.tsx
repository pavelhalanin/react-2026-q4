import { MemoryRouter } from 'react-router-dom';
import { Header } from '@/components/header/header';
import { render } from '@testing-library/react';

export const mockRenderHeader = (initialEntry = '/') =>
  render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Header />
    </MemoryRouter>,
  );
