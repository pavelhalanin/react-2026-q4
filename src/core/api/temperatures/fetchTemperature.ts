import type { TemperatureUnit } from './temperature.dto';

export const fetchTemperature = async (
  latitude: number,
  longitude: number,
  temperatureType: TemperatureUnit,
): Promise<unknown> => {
  const url =
    'https://api.open-meteo.com/v1/forecast?' +
    [
      `latitude=${encodeURIComponent(latitude)}`,
      `longitude=${encodeURIComponent(longitude)}`,
      `current=temperature_2m,weather_code`,
      `temperature_unit=${encodeURIComponent(temperatureType)}`,
    ].join('&');

  const response = await fetch(url);
  const httpStatus = response.status;
  if (httpStatus !== 200) {
    throw new Error(`HTTP ${httpStatus}`);
  }

  const data: unknown = await response.json();
  return data;
};
