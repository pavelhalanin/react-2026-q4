import type { ReactNode } from 'react';
import { useSavedLocationState } from '../../state/savedLocation/savedLocation';
import { InfoAlert } from '../Alert/InfoAlert/InfoAlert';
import styles from './SaveLocations.module.css';

export const SavedLocations = (): ReactNode => {
  const { savedLocations, removeSavedLocation } = useSavedLocationState();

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
        return (
          <div key={e.id} className={styles.saved_location__card}>
            <div style={{ color: 'gray' }}>ID = {e.id}</div>
            <div>{e.name}</div>
            <div>
              {e.weather?.tempC} {e.units === 'metric' ? '°C' : '°F'}
            </div>
            <button className="btn btn-sm btn-danger" onClick={() => removeSavedLocation(e.id)}>
              Remove saved location
            </button>
          </div>
        );
      })}
    </div>
  );
};
