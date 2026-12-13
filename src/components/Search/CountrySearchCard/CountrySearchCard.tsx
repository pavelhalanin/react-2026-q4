import type { ReactNode } from 'react';
import type { CountryDto } from '../../../core/api/countries/countries.dto';
import { getCountryImageSrc } from '../../../core/api/countries/getCountryImageSrc';
import { CountryGeoRow } from './CountryGeoRow/CountryGeoRow';
import { CountryRow } from './CountryRow/CountryRow';
import styles from './CountrySearchCard.module.css';
import { CountrySearchTemperatureButton } from './CountrySearchTemperatureButton/CountrySearchTemperatureButton';

export const CountrySearchCard = (props: CountryDto): ReactNode => {
  return (
    <div className={styles.country_card}>
      <div className={styles.country_card__inner}>
        <div className={styles.country_card__image_block}>
          <img src={getCountryImageSrc(props.country_code)} alt="" />
        </div>
        <div>
          <table>
            <tbody>
              <CountryRow title="Name" value={props.name} />
              <CountryRow title="Administrative div" value={props.admin1} />
              <CountryGeoRow
                title="Geolocation"
                latitude={props.latitude}
                longitude={props.longitude}
              />
              <CountryRow title="Elevation" value={props.elevation} />
              <CountryRow title="Timezone" value={props.timezone} />
              <CountryRow title="Population" value={props.population} />
            </tbody>
          </table>
        </div>
      </div>
      <CountrySearchTemperatureButton country={props} />
    </div>
  );
};
