import { describe, it, expect } from 'vitest';
import { getGraphqlCharacter } from './getGraphqlCharacter';

describe('getGraphqlCharacter', () => {
  it('includes the given id in character field', () => {
    const query = getGraphqlCharacter(42);

    expect(query).toContain('character(id: 42)');
  });
});
