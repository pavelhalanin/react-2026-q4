import type { ReactNode } from 'react';
import { getFormatedGeoText } from '../../../../core/api/countries/getFormatedGeoText';
import { getMapHref } from '../../../../core/api/countries/getMapHref';
import { GeoAltIcon } from '../../../../icons/GeoAltIcon';

interface GeoButtonPropsDto {
  latitude?: number;
  longitude?: number;
}

export const GeoButton = (props: GeoButtonPropsDto): ReactNode => {
  if ((!props.latitude && props.latitude !== 0) || (!props.longitude && props.longitude !== 0)) {
    return null;
  }

  return (
    <a
      className="btn btn-sm btn-warning"
      target="_blank"
      href={getMapHref(props.latitude, props.longitude)}
    >
      <span className="d-flex align-items-center gap-1">
        <GeoAltIcon />
        {'Map '}
        {getFormatedGeoText(props.latitude, props.longitude)}
      </span>
    </a>
  );
};
