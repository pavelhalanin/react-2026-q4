import type { ReactNode } from 'react';
import type { CountryDto } from '../../../../../core/api/countries/countries.dto';
import type { TemperatureDto } from '../../../../../core/api/temperatures/temperature.dto';
import { useSavedLocationState } from '../../../../../state/savedLocation/savedLocation';
import { FloppyFillIcon } from '../../../../../icons/FloppyFillIcon';

interface SaveLocationButtonPropsDto {
  temperatureData: TemperatureDto;
  countryData: CountryDto;
}

export const SaveLocationButton = (props: SaveLocationButtonPropsDto): ReactNode => {
  const { addSavedLocation } = useSavedLocationState();
  return (
    <button
      className="btn btn-sm btn-success"
      onClick={() => addSavedLocation(props.temperatureData, props.countryData)}
    >
      <span className="d-flex align-items-center gap-1">
        <FloppyFillIcon />
        Save location
      </span>
    </button>
  );
};
