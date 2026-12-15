import type { ReactNode } from 'react';
import { getFormatedGeoText } from '../../../../core/api/countries/getFormatedGeoText';
import { getMapHref } from '../../../../core/api/countries/getMapHref';
import styles from './CountryGeoRow.module.css';
import { GeoAltIcon } from '../../../../icons/GeoAltIcon';

interface CountriyGeoRowDto {
  title: string;
  latitude?: number;
  longitude?: number;
}

export const CountryGeoRow = (props: CountriyGeoRowDto): ReactNode => {
  if ((!props.latitude && props.latitude !== 0) || (!props.longitude && props.longitude !== 0)) {
    return null;
  }

  return (
    <tr>
      <td>{props.title}:</td>
      <td className={styles.country_geo}>
        <GeoAltIcon />
        <a target="_blank" href={getMapHref(props.latitude, props.longitude)}>
          {getFormatedGeoText(props.latitude, props.longitude)}
        </a>
      </td>
    </tr>
  );
};
