import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

import { sleep } from './sleep';

describe('sleep', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns a Promise that resolves after the specified delay', async () => {
    const spy = vi.fn();

    const promise = sleep(1000).then(spy);

    expect(spy).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(999);
    expect(spy).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1);
    await promise;
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('does not resolve before the delay has elapsed', async () => {
    let resolved = false;
    sleep(500).then(() => {
      resolved = true;
    });

    await vi.advanceTimersByTimeAsync(499);
    expect(resolved).toBe(false);

    await vi.advanceTimersByTimeAsync(1);
    expect(resolved).toBe(true);
  });

  it('resolves multiple parallel calls each at its own time', async () => {
    const order: string[] = [];

    sleep(100).then(() => order.push('100ms'));
    sleep(50).then(() => order.push('50ms'));
    sleep(200).then(() => order.push('200ms'));

    await vi.advanceTimersByTimeAsync(50);
    expect(order).toEqual(['50ms']);

    await vi.advanceTimersByTimeAsync(50);
    expect(order).toEqual(['50ms', '100ms']);

    await vi.advanceTimersByTimeAsync(100);
    expect(order).toEqual(['50ms', '100ms', '200ms']);
  });
});
