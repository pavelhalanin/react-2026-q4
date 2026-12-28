import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { Header } from '@/components/header/header';

export const mockRenderHeader = (initialEntry = '/') =>
  render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Header />
    </MemoryRouter>,
  );
