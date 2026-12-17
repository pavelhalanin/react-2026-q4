import type { ReactNode } from 'react';
import { useSavedLocationState } from '../../state/savedLocation/savedLocation';
import { InfoAlert } from '../Alert/InfoAlert/InfoAlert';
import styles from './SaveLocations.module.css';
import { TrashIcon } from '../../icons/TrashIcon';
import { GeoButton } from '../Search/CountrySearchCard/GeoButton/GeoButton';
import { WeatherCode } from '../WeatherCode/WeatherCode';
import { DangerAlert } from '../Alert/DangerAlert/DangerAlert';

export const SavedLocations = (): ReactNode => {
  const { savedLocations, removeSavedLocation, refetch } = useSavedLocationState();

  if (savedLocations.length === 0) {
    return (
      <div className={styles.saved_location__cards}>
        <InfoAlert>No saved locations</InfoAlert>
      </div>
    );
  }

  return (
    <div className={styles.saved_location__cards}>
      {savedLocations.map((e) => {
        if (e.error) {
          return (
            <DangerAlert key={e.id}>
              {e.error}
              <div>
                <button className="btn btn-sm btn-warning" onClick={() => refetch(e.id)}>
                  Update
                </button>
              </div>
            </DangerAlert>
          );
        }

        if (e.status === 'loading') {
          return <InfoAlert key={e.id}>loading</InfoAlert>;
        }

        const { label, icon } = WeatherCode(e.weather?.code);
        return (
          <div key={e.id} className={styles.saved_location__card}>
            <div className="d-flex gap-2 justify-content-between">
              <div className="d-flex gap-2">
                {icon}
                {label}
              </div>
              <div>{e.name}</div>
              <div style={{ fontSize: '1.4em' }}>
                {e.weather?.tempC} {e.units === 'metric' ? '°C' : '°F'}
              </div>
            </div>
            <div className="d-flex gap-2">
              <button
                className="btn btn-sm btn-danger d-flex justify-content-center align-items-center "
                onClick={() => removeSavedLocation(e.id)}
              >
                <span className="d-flex align-items-center gap-1">
                  <TrashIcon />
                  Remove location
                </span>
              </button>
              <GeoButton latitude={e.latitude} longitude={e.longitude} />
              <button className="btn btn-sm btn-warning" onClick={() => refetch(e.id)}>
                Update
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
