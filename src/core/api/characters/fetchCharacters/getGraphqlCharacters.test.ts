import { describe, expect, it } from 'vitest';
import { getGraphqlCharacters } from './getGraphqlCharacters';

describe('getGraphqlCharacters', () => {
  it('returns a GraphQL query for the given page', () => {
    const query = getGraphqlCharacters(3, 'morty');

    expect(query).toContain('characters(page: 3,');
  });

  it('includes search term in filter', () => {
    const query = getGraphqlCharacters(1, 'rick');

    expect(query).toContain('filter: {name: "rick"}');
  });

  it('escapes double quotes in search term', () => {
    const query = getGraphqlCharacters(1, '"rick"');

    expect(query).toContain('filter: {name: "\\"rick\\""}');
    expect(query).not.toContain('filter: {name: ""rick""}');
  });

  it('uses empty name filter when search is undefined', () => {
    const query = getGraphqlCharacters(1);

    expect(query).toContain('filter: {name: ""}');
  });
});
