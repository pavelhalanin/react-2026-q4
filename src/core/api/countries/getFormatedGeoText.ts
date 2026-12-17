export const getFormatedGeoText = (latitude: number, longitude: number): string => {
  return `${Number(latitude).toFixed(6)}°, ${Number(longitude).toFixed(6)}°`;
};
