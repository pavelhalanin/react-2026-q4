// getGraphqlCharacters.test.ts
import { describe, expect, it } from 'vitest';
import { getGraphqlCharacters } from './getGraphqlCharacters';

describe('getGraphqlCharacters', () => {
  it('returns a GraphQL query for the given page', () => {
    const query = getGraphqlCharacters(3);

    expect(query).toContain('characters(page: 3)');
  });
});
