import { render } from '@testing-library/react';

import { App } from '@/App';

export const mockRenderAppAt = (hash: string) => {
  window.location.hash = hash;
  return render(<App />);
};
