import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
  const KEY = 'test-key';

  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('setItem', () => {
    it('logs via console.info and does not throw when localStorage fails', () => {
      const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('Error');
      });

      const { result } = renderHook(() => useLocalStorage(KEY));

      expect(() => result.current.setItem('value')).not.toThrow();
      expect(infoSpy).toHaveBeenCalledWith(expect.any(Error));
    });
  });

  describe('getItem', () => {
    it('returns null when the key is missing', () => {
      const { result } = renderHook(() => useLocalStorage(KEY));

      expect(result.current.getItem()).toBeNull();
    });

    it('returns null and logs via console.info when stored value is invalid JSON', () => {
      const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});
      window.localStorage.setItem(KEY, '{invalid-json');

      const { result } = renderHook(() => useLocalStorage(KEY));

      expect(result.current.getItem()).toBeNull();
      expect(infoSpy).toHaveBeenCalledWith(expect.any(SyntaxError));
    });
  });

  describe('removeItem', () => {
    it('logs via console.info and does not throw when localStorage.removeItem fails', () => {
      const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});
      vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
        throw new Error('SecurityError');
      });

      const { result } = renderHook(() => useLocalStorage(KEY));

      expect(() => result.current.removeItem()).not.toThrow();
      expect(infoSpy).toHaveBeenCalledWith(expect.any(Error));
    });
  });
});
