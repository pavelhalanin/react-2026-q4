import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { HttpStatus } from '@/utils/api/types';
import { apiFetch } from '@/utils/api/api-fetch';

describe('apiFetch', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns JSON when status is 200', async () => {
    (fetch as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({
      status: HttpStatus.ok,
      json: vi.fn().mockResolvedValue({ id: 1 }),
    });

    await expect(apiFetch('/api/test/')).resolves.toEqual({ id: 1 });
  });

  it('throws an error on non-200 status', async () => {
    (fetch as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({
      status: 500,
      json: vi.fn(),
    });

    await expect(apiFetch('/api/test/')).rejects.toThrow('HTTP 500');
  });
});
