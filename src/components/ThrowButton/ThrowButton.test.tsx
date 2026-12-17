import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ThrowButton from './ThrowButton';

describe('ThrowButton', () => {
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  it('throws an error when the button is clicked', async () => {
    const user = userEvent.setup();

    expect(() => render(<ThrowButton />)).not.toThrow();

    const button = screen.getByRole('button', {
      name: 'Generate error boundary',
    });

    let caught: unknown;
    try {
      await user.click(button);
    } catch (error) {
      caught = error;
    }

    expect(caught).toBeInstanceOf(Error);
    expect((caught as Error).message).toBe('You are triggered custom error boundary');
  });
});
