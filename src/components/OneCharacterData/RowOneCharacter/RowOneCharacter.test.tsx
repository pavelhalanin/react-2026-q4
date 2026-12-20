import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { RowOneCharacter } from './RowOneCharacter';

describe('RowOneCharacter', () => {
  it('renders name and value in table cells', () => {
    render(
      <table>
        <tbody>
          <RowOneCharacter name="Status" value="Alive" />
        </tbody>
      </table>,
    );

    expect(screen.getByText('Status')).toBeInTheDocument();
    expect(screen.getByText('Alive')).toBeInTheDocument();
  });

  it('renders numeric value', () => {
    render(
      <table>
        <tbody>
          <RowOneCharacter name="ID" value={42} />
        </tbody>
      </table>,
    );

    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('42')).toBeInTheDocument();
  });

  it('renders nothing when value is undefined', () => {
    const { container } = render(
      <table>
        <tbody>
          <RowOneCharacter name="Status" />
        </tbody>
      </table>,
    );

    expect(container.querySelector('tr')).toBeNull();
    expect(screen.queryByText('Status')).not.toBeInTheDocument();
  });

  it('renders nothing when value is null', () => {
    const { container } = render(
      <table>
        <tbody>
          <RowOneCharacter name="Status" value={null} />
        </tbody>
      </table>,
    );

    expect(container.querySelector('tr')).toBeNull();
  });

  it('renders nothing when value is an empty string', () => {
    const { container } = render(
      <table>
        <tbody>
          <RowOneCharacter name="Status" value="" />
        </tbody>
      </table>,
    );

    expect(container.querySelector('tr')).toBeNull();
  });
});
