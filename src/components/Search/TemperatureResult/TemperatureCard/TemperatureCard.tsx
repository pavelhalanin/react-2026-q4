import { type ReactNode } from 'react';
import { useTemperatureState } from '../../../../state/temperature/TemperatureState';
import styles from './TemperatureCard.module.css';
import { InfoAlert } from '../../../Alert/InfoAlert/InfoAlert';
import { getCountryImageSrc } from '../../../../core/api/countries/getCountryImageSrc';
import { CountryRow } from '../../CountrySearchCard/CountryRow/CountryRow';
import { GeoButton } from '../../CountrySearchCard/GeoButton/GeoButton';
import { SaveLocationButton } from './SaveLocationButton/SaveLocationButton';

export const TemperatureCard = (): ReactNode => {
  const { temperetureState } = useTemperatureState();

  const data = temperetureState.data;
  const country = temperetureState.selectedCountry;

  if (!data || !country) {
    return null;
  }

  return (
    <InfoAlert>
      <div className={styles.country_card__inner}>
        <div className={styles.country_card__image_block}>
          <img src={getCountryImageSrc(country.country_code)} alt="" />
        </div>
        <div>
          <table>
            <tbody>
              <CountryRow title="Name" value={country.name} />
              <CountryRow title="Administrative div" value={country.admin1} />
              <tr>
                <td colSpan={2}>= = = = = = = =</td>
              </tr>
              <CountryRow
                title="Temperature"
                value={data.current.temperature_2m}
                postValue={data.current_units.temperature_2m}
              />

              <CountryRow title="Elevation" value={data.elevation} />
              <CountryRow title="Timezone" value={data.timezone} />
              <CountryRow title="Time" value={data.current.time} />
            </tbody>
          </table>
          <div className="d-flex gap-2">
            <SaveLocationButton countryData={country} temperatureData={data} />
            <GeoButton latitude={data.latitude} longitude={data.longitude} />
          </div>
        </div>
      </div>
    </InfoAlert>
  );
};
