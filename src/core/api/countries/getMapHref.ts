export const getMapHref = (latitude: number, longitude: number): string => {
  return `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}`;
};
