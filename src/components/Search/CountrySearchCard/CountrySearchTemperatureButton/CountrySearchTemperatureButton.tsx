import { type ReactNode } from 'react';
import { fetchTemperature } from '../../../../core/api/temperatures/fetchTemperature';
import { useTemperatureState } from '../../../../state/temperature/TemperatureState';
import type { TemperatureDto } from '../../../../core/api/temperatures/temperature.dto';
import type { CountryDto } from '../../../../core/api/countries/countries.dto';
import { useUnitState } from '../../../../state/unit/useUnitState';
import { getTemperatureUnitByTypeUnit } from '../../../../core/api/temperatures/getTemperatureUnitByTypeUnit';
import { BinocularsFillIcon } from '../../../../icons/BinocularsFillIcon';

interface CountrySearchTemperatureButtonDto {
  country: CountryDto;
}

export const CountrySearchTemperatureButton = (
  props: CountrySearchTemperatureButtonDto,
): ReactNode => {
  const { patchTemperatureState } = useTemperatureState();
  const { unitState } = useUnitState();

  const startFetchTemperature = async (): Promise<void> => {
    try {
      patchTemperatureState({
        selectedCountry: props.country,
        error: null,
        isLoading: true,
        data: null,
      });
      const fetchData = await fetchTemperature(
        props.country.latitude,
        props.country.longitude,
        getTemperatureUnitByTypeUnit(unitState),
      );
      const data = fetchData as TemperatureDto;
      patchTemperatureState({
        selectedCountry: props.country,
        error: null,
        isLoading: false,
        data: data,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (exception) {
      const message = String(exception);
      patchTemperatureState({
        selectedCountry: props.country,
        error: message,
        isLoading: false,
        data: null,
      });
    }
  };

  return (
    <button className="btn btn-sm btn-primary" onClick={() => startFetchTemperature()}>
      <span className="d-flex align-items-center gap-1">
        <BinocularsFillIcon />
        Show temperature
      </span>
    </button>
  );
};
