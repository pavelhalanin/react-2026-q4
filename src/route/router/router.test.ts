import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockCreateBrowserRouter = vi.fn();
const mockCreateHashRouter = vi.fn();

vi.mock('react-router-dom', () => ({
  createBrowserRouter: (...args: unknown[]) => mockCreateBrowserRouter(...args),
  createHashRouter: (...args: unknown[]) => mockCreateHashRouter(...args),
}));

const routesConfig = [{ path: '/', element: 'test' }];
vi.mock('../routesConfig/routesConfig', () => ({
  routesConfig,
}));

describe('router', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCreateBrowserRouter.mockReturnValue('browser-router');
    mockCreateHashRouter.mockReturnValue('hash-router');
    vi.resetModules();
  });

  it('uses createBrowserRouter when VITE_ROUTER_TYPE is browser', async () => {
    vi.stubEnv('VITE_ROUTER_TYPE', 'browser');

    const { router } = await import('./router');

    expect(mockCreateBrowserRouter).toHaveBeenCalledWith(routesConfig);
    expect(mockCreateHashRouter).not.toHaveBeenCalled();
    expect(router).toBe('browser-router');
  });

  it('uses createHashRouter when VITE_ROUTER_TYPE is hash', async () => {
    vi.stubEnv('VITE_ROUTER_TYPE', 'hash');

    const { router } = await import('./router');

    expect(mockCreateHashRouter).toHaveBeenCalledWith(routesConfig);
    expect(mockCreateBrowserRouter).not.toHaveBeenCalled();
    expect(router).toBe('hash-router');
  });

  it('uses createHashRouter when VITE_ROUTER_TYPE is undefined', async () => {
    vi.stubEnv('VITE_ROUTER_TYPE', '');

    const { router } = await import('./router');

    expect(mockCreateHashRouter).toHaveBeenCalledWith(routesConfig);
    expect(mockCreateBrowserRouter).not.toHaveBeenCalled();
    expect(router).toBe('hash-router');
  });
});
