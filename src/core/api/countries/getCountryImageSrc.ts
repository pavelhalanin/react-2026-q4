export const getCountryImageSrc = (countryCode: unknown): string => {
  const countryCodeLowerCase = String(countryCode).toLowerCase();
  return `https://open-meteo.com/images/country-flags/${countryCodeLowerCase}.svg`;
};
