export function createCacheKey(input: string | URL): string {
  const url = new URL(input, "http://localhost");

  const sortedParams = Array.from(url.searchParams.entries()).sort(
    ([keyA, valueA], [keyB, valueB]) => {
      const keyComparison = keyA.localeCompare(keyB);

      if (keyComparison !== 0) {
        return keyComparison;
      }

      return valueA.localeCompare(valueB);
    },
  );

  const query = new URLSearchParams(sortedParams).toString();

  return query ? `${url.pathname}?${query}` : url.pathname;
}