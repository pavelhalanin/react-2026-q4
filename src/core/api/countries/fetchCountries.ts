export const fetchCountries = async (search: string, signal: AbortSignal): Promise<unknown> => {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(search)}`;
  const response = await fetch(url, { signal });
  const httpStatus = response.status;
  if (httpStatus !== 200) {
    throw new Error(`HTTP ${httpStatus}`);
  }

  const data: unknown = await response.json();
  return data;
};
